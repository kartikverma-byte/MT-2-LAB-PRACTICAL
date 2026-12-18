import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Part A uses an in-memory array (no database required).
let movies = [
  {
    id: 1,
    title: "Space Voyager",
    language: "English",
    genre: "Sci-Fi",
    ticketPrice: 250,
    seatsAvailable: 40
  },
  {
    id: 2,
    title: "Dil Ka Safar",
    language: "Hindi",
    genre: "Romance",
    ticketPrice: 200,
    seatsAvailable: 0
  },
  {
    id: 3,
    title: "Laugh Riot",
    language: "Hindi",
    genre: "Comedy",
    ticketPrice: 180,
    seatsAvailable: 25
  }
];

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Welcome to Silver Screen Cinema</title></head>
      <body>
        <h1>Welcome to Silver Screen Cinema</h1>
        <p>Enjoy the latest movies with us!</p>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Contact - Silver Screen Cinema</title></head>
      <body>
        <h1>Silver Screen Cinema</h1>
        <p>Address: Main Market Road, New Delhi, India</p>
        <p>Show timings: 10:00 AM, 1:00 PM, 4:00 PM and 7:00 PM</p>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

// Keep this route before /movies/:id.
app.get("/movies/available", (req, res) => {
  const availableMovies = movies.filter(movie => movie.seatsAvailable > 0);
  res.status(200).json(availableMovies);
});

app.get("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movie = movies.find(item => item.id === movieId);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.status(200).json(movie);
});

// Q3. Add a movie
app.post("/movies", (req, res) => {
  const { id, title, language, genre, ticketPrice, seatsAvailable } = req.body;

  if (
    id === undefined ||
    !title ||
    !language ||
    !genre ||
    ticketPrice === undefined ||
    seatsAvailable === undefined ||
    typeof ticketPrice !== "number" ||
    ticketPrice <= 0
  ) {
    return res.status(400).json({
      message: "All fields are required and ticketPrice must be a positive number"
    });
  }

  if (movies.some(movie => movie.id === Number(id))) {
    return res.status(409).json({ message: "Movie id already exists" });
  }

  const newMovie = {
    id: Number(id),
    title,
    language,
    genre,
    ticketPrice,
    seatsAvailable: Number(seatsAvailable)
  };

  movies.push(newMovie);
  res.status(201).json({
    message: "Movie added successfully",
    movie: newMovie
  });
});

// Update movie details without allowing the id to change.
app.put("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex(movie => movie.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }

  const { id, ...updatedDetails } = req.body;
  movies[movieIndex] = { ...movies[movieIndex], ...updatedDetails, id: movieId };

  res.status(200).json({
    message: "Movie updated successfully",
    movie: movies[movieIndex]
  });
});

app.delete("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex(movie => movie.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }

  const deletedMovie = movies.splice(movieIndex, 1)[0];
  res.status(200).json({
    message: "Movie deleted successfully",
    movie: deletedMovie
  });
});

// Q4. Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error middleware: malformed JSON => 400; other errors => 500.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});

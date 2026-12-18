// Part B: Run these commands in mongosh, in order.
// First select the database and run the setup only once.

use cinemaDB

db.movies.insertMany([
  {
    id: 1, title: "Space Voyager", language: "English",
    genre: "Sci-Fi", ticketPrice: 250, seatsAvailable: 40
  },
  {
    id: 2, title: "Dil Ka Safar", language: "Hindi",
    genre: "Romance", ticketPrice: 200, seatsAvailable: 0
  },
  {
    id: 3, title: "Laugh Riot", language: "Hindi",
    genre: "Comedy", ticketPrice: 180, seatsAvailable: 25
  },
  {
    id: 4, title: "Dark Alley", language: "English",
    genre: "Thriller", ticketPrice: 220, seatsAvailable: 10
  },
  {
    id: 5, title: "Gaon Ki Kahani", language: "Hindi",
    genre: "Drama", ticketPrice: 150, seatsAvailable: 30
  },
  {
    id: 6, title: "Jungle Quest", language: "English",
    genre: "Adventure", ticketPrice: 230, seatsAvailable: 0
  }
]);

// Q5. Insert a new Hindi Sci-Fi movie, then display all Hindi movies.
db.movies.insertOne({
  id: 7,
  title: "Time Loop",
  language: "Hindi",
  genre: "Sci-Fi",
  ticketPrice: 210,
  seatsAvailable: 35
});

db.movies.find({ language: "Hindi" });

// Q6. Display title and ticketPrice for prices from 180 to 230 inclusive.
db.movies.find(
  { ticketPrice: { $gte: 180, $lte: 230 } },
  { _id: 0, title: 1, ticketPrice: 1 }
);

// Q7. Comedy and Drama movies with more than 20 available seats,
// sorted by title in ascending order.
db.movies.find({
  genre: { $in: ["Comedy", "Drama"] },
  seatsAvailable: { $gt: 20 }
}).sort({ title: 1 });

// Q8. Increase the price of every English movie by 20.
// Add "blockbuster" to movie id 1 without adding a duplicate tag.
db.movies.updateMany(
  { language: "English" },
  { $inc: { ticketPrice: 20 } }
);

db.movies.updateOne(
  { id: 1 },
  { $addToSet: { tags: "blockbuster" } }
);

// Q9. Execute all four operations in one bulkWrite() call, in order.
db.movies.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        title: "Ocean Mystery",
        language: "English",
        genre: "Adventure",
        ticketPrice: 240,
        seatsAvailable: 28
      }
    }
  },
  {
    updateOne: {
      filter: { id: 3 },
      update: { $inc: { seatsAvailable: -2 } }
    }
  },
  {
    updateOne: {
      filter: { id: 25 },
      update: { $set: { ticketPrice: 260 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { seatsAvailable: 0 }
    }
  }
]);

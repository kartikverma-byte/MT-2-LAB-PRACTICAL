# MT2-LABEXAM — Cinema Ticket Booking Application

Implementation for **MT2 Lab Examination, Set C** using Node.js, Express.js and MongoDB.

## Project contents

- `expressApp.js` — Part A REST API. Uses an in-memory JavaScript array.
- `cinema.mongodb.js` — Part B MongoDB setup and queries Q5–Q9.
- `screenshots/` — Store your own screenshots of the running server, browser pages, Postman requests and MongoDB outputs.

## Requirements

- Node.js and npm
- MongoDB with `mongosh` or MongoDB Compass (for Part B)

## Run Part A

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Express server:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000/` and `http://localhost:3000/contact`.
5. Test the JSON routes using Postman.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Cinema welcome page (HTML) |
| GET | `/contact` | Cinema contact details and show timings (HTML) |
| GET | `/movies` | List all movies |
| GET | `/movies/available` | List movies with seats available |
| GET | `/movies/:id` | Get one movie |
| POST | `/movies` | Add a movie |
| PUT | `/movies/:id` | Update movie details (id remains unchanged) |
| DELETE | `/movies/:id` | Delete a movie |

### Sample POST body

Choose **Body → raw → JSON** in Postman:

```json
{
  "id": 4,
  "title": "Mystery Manor",
  "language": "English",
  "genre": "Thriller",
  "ticketPrice": 210,
  "seatsAvailable": 35
}
```

## Run Part B

1. Start MongoDB.
2. Open `mongosh`.
3. Run the commands from `cinema.mongodb.js` in order. Run the initial `insertMany()` setup only once, otherwise duplicate records may be created.
4. Record the output of Q5–Q9 for your lab submission.

## Notes

- Part A and Part B are independent, as specified in the question.
- Part A does not use MongoDB.
- Add your own required screenshots to the `screenshots/` folder.
- Before submission, create the GitHub repository `MT2-LABEXAM` and follow the commit/push instructions in your lab question.

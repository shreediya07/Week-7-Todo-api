# To-Do List REST API

Express + MongoDB (Mongoose) REST API for a collaborative To-Do List application.

## Setup

1. **Install Node.js 18+** and either local MongoDB or a free MongoDB Atlas cluster.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your environment file:
   ```bash
   cp .env.example .env
   ```
4. Edit `.env`:

   | Variable      | Description                                   | Example                                   |
   |---------------|-----------------------------------------------|-------------------------------------------|
   | `PORT`        | Port the server listens on                    | `3000`                                    |
   | `MONGODB_URI` | MongoDB connection string                     | `mongodb://127.0.0.1:27017/todo_db`       |
   | `NODE_ENV`    | Environment name                              | `development`                             |

   **MongoDB Atlas:** copy the connection string from *Connect > Drivers*, e.g.
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/todo_db`.
   Add your IP under *Network Access* and create a database user.
5. Start the server:
   ```bash
   npm start
   ```
   Expected console output: `MongoDB connected` and `Server running on http://localhost:3000`.

## Testing the endpoints

Open `api.http` in VS Code (REST Client extension) or import the requests into Postman.

| Method | Route            | Success | Errors        |
|--------|------------------|---------|---------------|
| POST   | /api/tasks       | 201     | 400           |
| GET    | /api/tasks       | 200     | 400 (bad filter) |
| GET    | /api/tasks/:id   | 200     | 404           |
| PUT/PATCH | /api/tasks/:id | 200    | 400, 404      |
| DELETE | /api/tasks/:id   | 200     | 404           |

Any unexpected failure returns `500 {"error":"Internal Server Error"}` with no stack trace.

## Project structure

```
server.js              entry point
src/app.js             Express app + middleware
src/config/db.js       database connection
src/models/Task.js     Mongoose schema
src/routes/tasks.js    CRUD routes
src/middleware/errorHandler.js
api.http               sample requests
```

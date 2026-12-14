# Viva Notes

## Project in one minute
TaskFlow is a REST API. A client (Postman) sends an HTTP request → `server.js` → `routes/taskRoutes.js` picks a function → `controllers/taskController.js` talks to MongoDB through the `Task` model → a JSON response goes back. Any error goes to `errorMiddleware.js`, which sends a JSON error with the right status code.

## Node.js
- **Node.js**: runs JavaScript outside the browser, on the server.
- **Why use it?** Fast, same language for frontend and backend, huge package ecosystem.
- **npm**: Node package manager; installs libraries listed in `package.json`.
- **Nodemon**: restarts the server automatically when files change (`npm run dev`).
- **Asynchronous programming**: long tasks (like database calls) run without blocking the server; we wait for results with `await`.

## Express.js
- **Express**: a framework that makes building servers and routes easier.
- **Middleware**: a function that runs between request and response (`express.json()`, error handler).
- **Express Router**: lets us group routes in separate files (`taskRoutes.js`).
- **Route parameter**: part of the URL, `/api/tasks/:id` → `req.params.id`.
- **Query parameter**: after `?`, `/api/tasks?status=Pending` → `req.query.status`.
- **req.body**: the JSON the client sends (needs `express.json()`).
- **REST API**: a way to design APIs using URLs for resources and HTTP methods for actions.

## HTTP
- **GET** reads data. **POST** creates data. **PATCH** updates only some fields. **DELETE** removes data.
- **PUT vs PATCH**: PUT replaces the whole resource; PATCH changes only the fields you send.
- **Status codes**: 200 OK, 201 Created, 400 bad request, 404 not found, 500 server error.

## MongoDB and Mongoose
- **MongoDB**: NoSQL database storing JSON-like documents.
- **Collection**: group of documents (like a table): `tasks`.
- **Document**: one record (one task).
- **ObjectId**: unique 24-character ID MongoDB gives each document (`_id`).
- **Mongoose**: library that lets Node work with MongoDB using schemas and models.
- **Schema**: defines fields, types, defaults and validation. **Model**: the tool (`Task`) used to create, find, update and delete documents.

## JavaScript
- **async/await**: easier way to write code that waits for Promises.
- **Promise**: an object for a result that will arrive later.
- **try/catch**: runs code and catches errors; we pass errors on with `next(error)`.
- **Destructuring**: `const { status, priority } = req.query`.
- **Arrow function**: `(req, res) => { ... }`.

## Project-specific
- **Connecting to MongoDB**: `config/db.js` calls `mongoose.connect(process.env.MONGO_URI)`. `server.js` starts listening only after it succeeds; if it fails, the app exits.
- **Create Task**: reads `req.body`, keeps only allowed fields, `Task.create()` validates (title required, enums) and saves, returns 201.
- **Update Task**: checks the ID, `findByIdAndUpdate` with `new: true` (return updated task) and `runValidators: true` (validate changes). Only provided fields change. Missing task → 404.
- **Delete**: validates ID, `findByIdAndDelete`; if nothing was found → 404.
- **Search**: `{ title: { $regex: text, $options: "i" } }` does partial, case-insensitive matching inside MongoDB.
- **Combined filters**: one `filter` object is built; each query parameter adds a property, so MongoDB applies all of them together.
- **Sorting**: `.sort({ createdAt: -1 })` for latest; for due date we use an aggregation so tasks without a date go last.
- **Statistics**: `countDocuments()` for total and each status.
- **Why `/stats` before `/:id`?** Express checks routes in order; otherwise "stats" would be read as an ID.
- **Environment variables**: keep secrets (like the database password) out of the code and GitHub.
- **Why Postman?** To send requests (POST, PATCH, DELETE) and check responses without building a frontend.
- **Timestamps**: `{ timestamps: true }` adds `createdAt` and `updatedAt` automatically.

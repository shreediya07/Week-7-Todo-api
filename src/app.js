// Import Express to create and configure the application.
const express = require('express');

// Import the task routes to handle task-related API requests.
const taskRoutes = require('./routes/tasks');

// Import middleware functions to handle 404 errors and other application errors.
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Create an instance of the Express application.
const app = express();

// Middleware to parse incoming JSON request bodies.
// This allows the application to access JSON data through req.body.
app.use(express.json());

// Register task routes with the '/api/tasks' base URL.
// All task-related API requests will be handled by taskRoutes.
app.use('/api/tasks', taskRoutes);

// Handle requests to routes that do not exist.
// Returns a 404 (Not Found) response in JSON format.
app.use(notFound);

// Global error-handling middleware.
// Handles errors passed from route handlers and other middleware.
app.use(errorHandler);

// Export the Express application so it can be used by the server file.
module.exports = app;
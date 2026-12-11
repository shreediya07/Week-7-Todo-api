// Import Express to create and manage API routes.
const express = require('express');

// Import Mongoose to validate MongoDB ObjectIds.
const mongoose = require('mongoose');

// Import the Task model to perform database operations.
const Task = require('../models/Task');

// Create an Express router to handle task-related API endpoints.
const router = express.Router();

// Define the fields that clients are allowed to create or update.
const ALLOWED = ['title', 'description', 'isCompleted', 'dueDate'];

// Filter the request body to include only the allowed fields.
// This prevents clients from modifying restricted database fields.
const pick = (body) =>
  Object.fromEntries(Object.entries(body || {}).filter(([k]) => ALLOWED.includes(k)));

// Middleware to validate the task ID before processing a request.
// Returns a 404 error if the provided ID is not a valid MongoDB ObjectId.
function validateId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: 'Task not found' });
  }

  // Continue to the next middleware or route handler if the ID is valid.
  next();
}

// CREATE - Add a new task to the database.
router.post('/', async (req, res, next) => {
  try {
    // Create a new task using only the permitted fields from the request body.
    const task = await Task.create(pick(req.body));

    // Return the newly created task with HTTP status 201 (Created).
    res.status(201).json(task);
  } catch (err) {
    // Pass any errors to the centralized error-handling middleware.
    next(err);
  }
});

// READ ALL - Retrieve all tasks from the database.
// Supports an optional query parameter (?completed=true or ?completed=false).
router.get('/', async (req, res, next) => {
  try {
    // Initialize an empty filter to retrieve all tasks by default.
    const filter = {};

    // Check whether the completed query parameter was provided.
    if (req.query.completed !== undefined) {

      // Validate that the query parameter contains only true or false.
      if (!['true', 'false'].includes(req.query.completed)) {
        return res.status(400).json({ error: 'completed must be "true" or "false"' });
      }

      // Apply the completion status as a database filter.
      filter.isCompleted = req.query.completed === 'true';
    }

    // Retrieve tasks matching the filter and sort them by creation date,
    // displaying the newest tasks first.
    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    // Return the list of tasks with HTTP status 200 (OK).
    res.status(200).json(tasks);
  } catch (err) {
    // Forward any errors to the error-handling middleware.
    next(err);
  }
});

// READ ONE - Retrieve a single task using its MongoDB ID.
router.get('/:id', validateId, async (req, res, next) => {
  try {
    // Search for a task that matches the provided ID.
    const task = await Task.findById(req.params.id);

    // Return a 404 error if the requested task does not exist.
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Return the requested task with HTTP status 200 (OK).
    res.status(200).json(task);
  } catch (err) {
    // Forward any database errors to the error-handling middleware.
    next(err);
  }
});

// UPDATE - Partially update an existing task using the PATCH method.
router.patch('/:id', validateId, async (req, res, next) => {
  try {
    // Update only the permitted fields provided in the request body.
    // new: true returns the updated document.
    // runValidators: true ensures that schema validation rules are applied.
    const task = await Task.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });

    // Return a 404 error if the task does not exist.
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Return the updated task with HTTP status 200 (OK).
    res.status(200).json(task);
  } catch (err) {
    // Forward any errors to the centralized error handler.
    next(err);
  }
});

// UPDATE - Replace the editable fields of an existing task using PUT.
router.put('/:id', validateId, async (req, res, next) => {
  try {
    // Extract only the permitted fields from the request body.
    const body = pick(req.body);

    // Find the existing task using its MongoDB ID.
    const task = await Task.findById(req.params.id);

    // Return a 404 error if the task cannot be found.
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Replace the editable task fields with the submitted values.
    // If isCompleted is not provided, its default value is set to false.
    task.set({
      title: body.title,
      description: body.description,
      isCompleted: body.isCompleted ?? false,
      dueDate: body.dueDate,
    });

    // Save the updated task to the database.
    // This also runs the schema validation rules, including the required title.
    await task.save();

    // Return the updated task with HTTP status 200 (OK).
    res.status(200).json(task);
  } catch (err) {
    // Forward any errors to the centralized error handler.
    next(err);
  }
});

// DELETE - Remove a task from the database using its ID.
router.delete('/:id', validateId, async (req, res, next) => {
  try {
    // Find the task by ID and permanently delete it from the database.
    const task = await Task.findByIdAndDelete(req.params.id);

    // Return a 404 error if the requested task does not exist.
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Send a success message and the deleted task ID.
    res.status(200).json({ message: 'Task deleted', id: req.params.id });
  } catch (err) {
    // Forward any errors to the centralized error-handling middleware.
    next(err);
  }
});
// Export the router so it can be connected to the main Express application.
module.exports = router;
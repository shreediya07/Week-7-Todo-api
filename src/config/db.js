// Import the Mongoose library to connect and interact with MongoDB.
const mongoose = require('mongoose');

// Function to establish a connection with the MongoDB database.
async function connectDB() {

  // Retrieve the MongoDB connection string from the environment variables.
  const uri = process.env.MONGODB_URI;

  // Check whether the MongoDB connection string is available.
  if (!uri) {
    console.error('MONGODB_URI is not set. Copy .env.example to .env first.');
    process.exit(1); // Exit the application if the connection string is missing.
  }

  try {
    // Establish a connection to the MongoDB database using Mongoose.
    await mongoose.connect(uri);

    // Display a success message after establishing the connection.
    console.log('MongoDB connected');

  } catch (err) {
    // Display the error message if the database connection fails.
    console.error('MongoDB connection failed:', err.message);

    // Stop the application if the database connection is unsuccessful.
    process.exit(1);
  }
}

// Export the connectDB function so it can be used in other files.
module.exports = connectDB;
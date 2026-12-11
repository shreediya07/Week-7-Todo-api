
// Load environment variables from the .env file into process.env.
require('dotenv').config();

// Import the configured Express application.
const app = require('./src/app');

// Import the function responsible for connecting to MongoDB.
const connectDB = require('./src/config/db');

// Get the port number from environment variables.
// Use port 3000 as the default if PORT is not defined.
const PORT = process.env.PORT || 3000;

// Establish a connection to the MongoDB database before starting the server.
connectDB().then(() => {

  // Start the Express server after a successful database connection.
  // Display the server URL in the console once it starts running.
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );
});

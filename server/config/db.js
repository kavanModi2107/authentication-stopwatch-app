const mongoose = require('mongoose');

/**
 * connectDB
 * ---------
 * Establishes a connection to MongoDB Atlas using the URI stored in .env.
 * Exits the process if the connection fails, since the app cannot function
 * without a database connection.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Atlas connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    // Exit process with failure — no point running the server without a DB
    process.exit(1);
  }
};

module.exports = connectDB;

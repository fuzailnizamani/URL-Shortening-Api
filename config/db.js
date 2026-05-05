const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Surgical connection to the URI provided in your .env
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Connection Failure: ${error.message}`);
        process.exit(1); // Immediate shutdown on failure
    }
};

module.exports = connectDB;
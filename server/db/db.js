const mongoose = require('mongoose');


const connectToDB = () => {
    // If MONGO_URL is not set or is a dummy value, skip connection
    if (!process.env.MONGO_URL || process.env.MONGO_URL.includes('127.0.0.1') || process.env.MONGO_URL.includes('localhost')) {
        console.log('⚠️  MongoDB not configured - using in-memory mode (data will not persist)');
        console.log('💡 To use MongoDB Atlas:');
        console.log('   1. Create free account at https://www.mongodb.com/cloud/atlas');
        console.log('   2. Add connection string to MONGO_URL in .env file');
        return;
    }

    mongoose.connect(process.env.MONGO_URL)
        .then(() => {
        console.log('✓ Connected to MongoDB');
    })
    .catch((error) => {
        console.error('✗ Error connecting to MongoDB:', error.message);
        console.log('⚠️  Server will run without database - some features may not work');
    });
};

module.exports = connectToDB;

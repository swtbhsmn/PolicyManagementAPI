const mongoose = require('mongoose');

let isConnected = false; // connection state

async function connect() {
    if (isConnected) {
        console.log('MongoDB connection already established');
        return mongoose.connection;
    }

    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/policydb';

    try {
        await mongoose.connect(uri, {});
        isConnected = true;
        console.log('MongoDB connected');
        return mongoose.connection;
    } catch (err) {
        console.error('MongoDB connection error:', err);
        throw err;
    }
}

module.exports = { connect };

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MessageSchema = new Schema({
    message: String,
    day: Number,
    time: String,
    executed: { type: Boolean, default: false },
    scheduledAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema);
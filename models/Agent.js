const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const AgentSchema = new Schema({
    name: { type: String, required: true, trim: true },
}, { timestamps: true });
AgentSchema.index({ name: 1 }); // Faster lookup
module.exports = mongoose.model('Agent', AgentSchema);


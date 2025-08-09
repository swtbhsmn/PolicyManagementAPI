const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PolicyCarrierSchema = new Schema({
    companyName: { type: String, required: true, trim: true }
}, { timestamps: true });
module.exports = mongoose.model('PolicyCarrier', PolicyCarrierSchema);

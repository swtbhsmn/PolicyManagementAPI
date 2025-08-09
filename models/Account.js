const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AccountSchema = new Schema({
    name: { type: String, required: true, trim: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    csr: { type: String, trim: true },
    hasActiveClientPolicy: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Account', AccountSchema);

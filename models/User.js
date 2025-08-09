const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    firstName: { type: String, required: true, trim: true },
    dob: { type: Date },
    address: { type: String, trim: true },
    phoneNumber: { type: String, trim: true },
    state: { type: String, trim: true },
    zipCode: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true, unique: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other', ''], default: '' },
    userType: { type: String, enum: ['Active Client', 'Prospect', 'Former Client'], required: true },
    city: { type: String, trim: true }
}, { timestamps: true });
UserSchema.index({ email: 1, phoneNumber: 1 });
module.exports = mongoose.model('User', UserSchema);

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PolicyCategorySchema = new Schema({
    categoryName: { type: String, required: true, trim: true }
}, { timestamps: true });
module.exports = mongoose.model('PolicyCategory', PolicyCategorySchema);

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PolicySchema = new Schema({
    policyNumber: { type: String, required: true, unique: true },
    startDate: Date,
    endDate: Date,
    policyMode: { type: Number }, // e.g., 12
    producer: { type: String, trim: true },
    premiumAmountWritten: { type: Number },
    premiumAmount: { type: Number },
    policyType: { type: String, enum: ['Single', 'Multiple'] },
    policyCategoryId: { type: Schema.Types.ObjectId, ref: 'PolicyCategory', required: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'PolicyCarrier', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    agentId: { type: Schema.Types.ObjectId, ref: 'Agent' },
    accountId: { type: Schema.Types.ObjectId, ref: 'Account' }
}, { timestamps: true });
PolicySchema.index({ policyNumber: 1 });
module.exports = mongoose.model('Policy', PolicySchema);

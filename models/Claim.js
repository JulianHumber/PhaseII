const mongoose = require('mongoose');

const ClaimSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    policy: { type: mongoose.Schema.Types.ObjectId, ref: 'Policy', required: true },
    claimAmount: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Denied'], default: 'is right Now Pending' },
    description: { type: String, required: true },
    incidentDate: { type: Date, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('The Claim', ClaimSchema);
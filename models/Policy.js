const mongoose = require('mongoose');

const PolicySchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['The Life', 'The Health', 'The Auto', 'The Home'], required: true },
    premium: { type: Number, required: true },
    description: { type: String },
    coverageAmount: { type: Number, required: true }
});

module.exports = mongoose.model('The Policy', PolicySchema);
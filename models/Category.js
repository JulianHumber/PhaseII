const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true }, 
    description: String,
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High'] }
});

module.exports = mongoose.model('The Category', CategorySchema);
const mongoose = require('mongoose');

const AgentSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    department: { type: String, default: 'The Claims Adjuster' },
    active: { type: Boolean, default: true }
});

module.exports = mongoose.model('The Agent', AgentSchema);
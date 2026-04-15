const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    paymentDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['Completed', 'Pending', 'Failed'], default: 'Completed' },
    method: { type: String, enum: ['The Credit Card', 'The Bank Transfer', 'The PayPal'] }
});

module.exports = mongoose.model('The Payment', PaymentSchema);
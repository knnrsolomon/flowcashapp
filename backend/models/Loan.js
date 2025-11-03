// models/Loan.js
import mongoose from 'mongoose';

const LoanSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  name: { type: String }, // cached customer name
  principal: { type: Number, required: true },
  interestRate: { type: Number, default: 0 }, // percentage e.g. 12
  termMonths: { type: Number, default: 12 },
  disbursedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['Pending','Approved','Paid','Defaulted'], default: 'Pending' },
  outstanding: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const Loan = mongoose.model('Loan', LoanSchema);
export default Loan;

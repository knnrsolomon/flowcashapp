// models/Transaction.js
import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  name: { type: String },
  type: { type: String, enum: ["deposit", "withdrawal", "credit", "debit", "repayment"], required: true },
  amount: { type: Number, required: true },
  note: { type: String, default: "" },
  status: { type: String, enum: ["pending", "approved"], default: "pending" },
  date: { type: Date, default: Date.now },
  approvedAt: { type: Date },
});

const Transaction = mongoose.model("Transaction", TransactionSchema);
export default Transaction;

// models/Customer.js
import mongoose from 'mongoose';

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  idNumber: { type: String, default: '' },
  address: { type: String, default: '' },
  age: { type: Number },
  nextOfKin: { type: String, default: '' },
  businessType: { type: String, default: '' },
  balance: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const Customer = mongoose.model('Customer', CustomerSchema);
export default Customer;


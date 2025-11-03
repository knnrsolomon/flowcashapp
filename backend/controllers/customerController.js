// controllers/customerController.js
import Customer from '../models/Customer.js';

export const createCustomer = async (req, res) => {
  try {
    console.log("📩 Incoming data:", req.body); // log the request body

    const data = req.body;
    const c = new Customer(data);
    await c.save();

    console.log("✅ Saved customer:", c);
    res.status(201).json({ success: true, customer: c });
  } catch (err) {
    console.error("❌ Error creating customer:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getCustomers = async (req, res) => {
  try {
    console.log("📥 Fetching all customers...");
    const customers = await Customer.find().sort({ createdAt: -1 });
    console.log("✅ Found", customers.length, "customers");
    res.json({ success: true, customers });
  } catch (err) {
    console.error("❌ Error fetching customers:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Customer.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ success: true, customer: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    await Customer.findByIdAndDelete(id);
    res.json({ success: true, message: 'Customer deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

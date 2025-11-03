// controllers/loanController.js
import Loan from '../models/Loan.js';
import Customer from '../models/Customer.js';

// create loan (simple scaffold)
export const createLoan = async (req, res) => {
  try {
    const { customerId, principal, interestRate = 0, termMonths = 12 } = req.body;
    const customer = await Customer.findById(customerId);
    if (!customer) return res.status(404).json({ success: false, error: 'Customer not found' });

    const loan = new Loan({
      customerId,
      name: customer.name,
      principal,
      interestRate,
      termMonths,
      status: 'Approved',
      outstanding: Number(principal)
    });
    await loan.save();

    res.status(201).json({ success: true, loan });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getLoans = async (req, res) => {
  try {
    const loans = await Loan.find().sort({ disbursedAt: -1 });
    res.json({ success: true, loans });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateLoan = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Loan.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ success: true, loan: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteLoan = async (req, res) => {
  try {
    const { id } = req.params;
    await Loan.findByIdAndDelete(id);
    res.json({ success: true, message: 'Loan deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

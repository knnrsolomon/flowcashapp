// controllers/transactionController.js
import Transaction from "../models/Transaction.js";
import Customer from "../models/Customer.js";

/**
 * 🧾 Create a new transaction
 * (Deposit or Withdrawal) — starts as "pending"
 */
export const createTransaction = async (req, res) => {
  try {
    const { customerId, type, amount, note } = req.body;

    const customer = await Customer.findById(customerId);
    if (!customer)
      return res.status(404).json({ success: false, error: "Customer not found" });

    // Save transaction as pending first — approval adjusts balance
    const tx = new Transaction({
      customerId,
      name: customer.name,
      type,
      amount: Number(amount),
      note: note || "",
      status: "pending",
      date: new Date(),
    });

    await tx.save();
    res.status(201).json({ success: true, transaction: tx });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

/**
 * 📄 Get all transactions (sorted newest first)
 */
export const getTransactions = async (req, res) => {
  try {
    const txs = await Transaction.find()
      .populate("customerId", "name") // show customer name
      .sort({ date: -1 });

    res.json({ success: true, transactions: txs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

/**
 * ✅ Approve a pending transaction and update customer balance
 */
export const approveTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const tx = await Transaction.findById(id);
    if (!tx)
      return res.status(404).json({ success: false, error: "Transaction not found" });

    if (tx.status === "approved")
      return res.json({ success: false, error: "Transaction already approved" });

    const customer = await Customer.findById(tx.customerId);
    if (!customer)
      return res.status(404).json({ success: false, error: "Customer not found" });

    // Update customer balance
    if (["deposit", "credit", "repayment"].includes(tx.type)) {
      customer.balance += Number(tx.amount);
    } else if (["withdrawal", "debit"].includes(tx.type)) {
      if (customer.balance < tx.amount)
        return res.json({ success: false, error: "Insufficient balance" });
      customer.balance -= Number(tx.amount);
    }

    await customer.save();

    tx.status = "approved";
    tx.approvedAt = new Date();
    await tx.save();

    res.json({ success: true, message: "Transaction approved", transaction: tx });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

/**
 * 🗑️ Delete a transaction and optionally reverse balance if it was approved
 */
export const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const tx = await Transaction.findById(id);
    if (!tx)
      return res.status(404).json({ success: false, error: "Transaction not found" });

    const customer = await Customer.findById(tx.customerId);

    // Reverse balance if transaction had already been approved
    if (customer && tx.status === "approved") {
      if (["deposit", "credit", "repayment"].includes(tx.type)) {
        customer.balance -= Number(tx.amount);
      } else if (["withdrawal", "debit"].includes(tx.type)) {
        customer.balance += Number(tx.amount);
      }
      await customer.save();
    }

    await tx.deleteOne();
    res.json({ success: true, message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

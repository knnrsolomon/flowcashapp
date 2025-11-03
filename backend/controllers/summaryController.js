// controllers/summaryController.js
import Customer from "../models/Customer.js";
import Transaction from "../models/Transaction.js";

export const getSummary = async (req, res) => {
  try {
    // Fetch customers and transactions
    const customers = await Customer.find();
    const transactions = await Transaction.find();

    // Totals
    const totalCustomers = customers.length;
    const totalBalance = customers.reduce((sum, c) => sum + (c.balance || 0), 0);

    const totalDeposits = transactions
      .filter(t => ["deposit", "credit", "repayment"].includes(t.type))
      .reduce((sum, t) => sum + t.amount, 0);

    const totalWithdrawals = transactions
      .filter(t => ["withdrawal", "debit"].includes(t.type))
      .reduce((sum, t) => sum + t.amount, 0);

    // Placeholder for future loan data
    const totalLoans = transactions
      .filter(t => t.type === "loan")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalRepaid = transactions
      .filter(t => t.type === "repayment")
      .reduce((sum, t) => sum + t.amount, 0);

    const outstandingLoans = totalLoans - totalRepaid;

    res.json({
      success: true,
      summary: {
        totalCustomers,
        totalBalance,
        totalDeposits,
        totalWithdrawals,
        totalLoans,
        totalRepaid,
        outstandingLoans
      }
    });
  } catch (err) {
    console.error("❌ Summary error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
};

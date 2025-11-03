// routes/transactionRoutes.js
import express from "express";
import {
  createTransaction,
  getTransactions,
  approveTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();

// ➕ Create new transaction (default pending)
router.post("/", createTransaction);

// 📄 Get all transactions
router.get("/", getTransactions);

// ✅ Approve a pending transaction
router.put("/:id/approve", approveTransaction);

// 🗑️ Delete a transaction
router.delete("/:id", deleteTransaction);

// Optional convenience endpoints for future forms
router.post("/deposit", (req, res, next) => {
  req.body.type = "deposit";
  next();
}, createTransaction);

router.post("/withdrawal", (req, res, next) => {
  req.body.type = "withdrawal";
  next();
}, createTransaction);

export default router;

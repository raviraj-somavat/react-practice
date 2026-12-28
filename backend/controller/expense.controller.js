import mongoose from 'mongoose';
import expenseModel from '../model/expense.js';

// Create a new expense
export const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || !category || amount === undefined || amount === '') {
      return res.status(400).json({ msg: 'Title, amount, and category are required' });
    }

    const expense = await expenseModel.create({
      title,
      amount: Number(amount),
      category,
      ...(date ? { date } : {}),
    });

    return res.status(201).json({ msg: 'Expense created', data: expense });
  } catch (e) {
    return res.status(500).json({ msg: `Error while creating expense: ${e.message}` });
  }
};

// Get all expenses (newest first)
export const getAllExpense = async (req, res) => {
  try {
    const data = await expenseModel.find().sort({ date: -1, createdAt: -1 });
    return res.status(200).json({ msg: 'Expenses fetched', data });
  } catch (e) {
    return res.status(500).json({ msg: `Error while fetching expenses: ${e.message}` });
  }
};

// Update an expense by ID
export const UpdateExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: 'Invalid expense ID' });
    }

    const updateData = await expenseModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updateData) {
      return res.status(404).json({ msg: 'Expense not found' });
    }

    return res.status(200).json({ msg: 'Expense updated', data: updateData });
  } catch (e) {
    return res.status(500).json({ msg: `Error during update: ${e.message}` });
  }
};

// Delete an expense by ID
export const DeleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: 'Invalid expense ID' });
    }

    const deletedData = await expenseModel.findByIdAndDelete(id);

    if (!deletedData) {
      return res.status(404).json({ msg: 'Expense not found' });
    }

    return res.status(200).json({ msg: 'Expense deleted', data: deletedData });
  } catch (e) {
    return res.status(500).json({ msg: `Error while deleting expense: ${e.message}` });
  }
};

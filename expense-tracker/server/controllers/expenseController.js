const Expense = require('../models/Expense');
const User=require('../models/User');
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });

    const user = await User.findById(req.user.id).select('weeklyLimit monthlyLimit');

    res.json({
      expenses,
      weeklyLimit: user.weeklyLimit,
      monthlyLimit: user.monthlyLimit
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
exports.addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;

  if (!title || amount === undefined || !category || !date) {
    return res.status(400).json({ message: 'Please fill in all required fields including title' });
  }

  try {
    const newExpense = new Expense({
      userId: req.user.id,
      title,
      amount,
      category,
      description,
      date,
    });
    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.updateExpense = async (req, res) => {
  const updated = await Expense.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.deleteExpense = async (req, res) => {
  await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  res.json({ message: 'Deleted' });
};

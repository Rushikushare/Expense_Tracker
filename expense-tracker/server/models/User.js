const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
   weeklyLimit: { type: Number, default: 10000 },
    monthlyLimit: { type: Number, default: 40000 },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

const User = require('../models/User');

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('username email weeklyLimit monthlyLimit');
    if (!user) return res.status(404).json({ message: 'User not found' });

    // console.log('User from DB:', user);

    res.json({

      name: user.username,
      email: user.email,
      weeklyLimit:user.weeklyLimit,
      monthlyLimit:user.monthlyLimit
    });
  } catch (err) {
    console.error('Error fetching user profile:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
// Update weekly and monthly limits
const updateLimits = async (req, res) => {
  try {
    const { weeklyLimit, monthlyLimit } = req.body;

    if (weeklyLimit === undefined || monthlyLimit === undefined) {
      return res.status(400).json({ message: 'weeklyLimit and monthlyLimit are required' });
    }

    const user = await User.findById(req.user.id); // <-- correct ID
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.weeklyLimit = weeklyLimit;
    user.monthlyLimit = monthlyLimit;

    await user.save();

    res.json({
      message: 'Limits updated successfully',
      user: {
        name: user.username,
        email: user.email,
        weeklyLimit: user.weeklyLimit,
        monthlyLimit: user.monthlyLimit,
      },
    });

    console.log(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


module.exports = { getUserProfile,updateLimits };

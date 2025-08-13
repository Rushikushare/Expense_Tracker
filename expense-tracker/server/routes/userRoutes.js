const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');
const { getUserProfile,updateLimits } = require('../controllers/userController');



router.get('/profile', auth, getUserProfile); // Protected route
// router.get('/profile', auth, getProfile);
router.put('/limits', auth, updateLimits);

module.exports = router;

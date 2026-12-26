const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const auth = require('../middleware/auth');

router.post('/login', async (req, res) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email });
    if (!admin || !(await bcrypt.compare(req.body.password || '', admin.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({
      token: jwt.sign(
        { id: admin._id, email: admin.email },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      ),
    });
  } catch (e) {
    res.status(500).json({ message: 'Login failed' });
  }
});

// Change the signed-in admin's password. Requires a valid JWT and the
// current password, so a stolen token alone cannot lock the real admin out.
router.patch('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters' });
    }
    const admin = await Admin.findById(req.admin.id);
    if (!admin) return res.status(404).json({ message: 'Admin account not found' });
    if (!(await bcrypt.compare(currentPassword || '', admin.password))) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    if (await bcrypt.compare(newPassword, admin.password)) {
      return res.status(400).json({ message: 'New password must be different from the current password' });
    }
    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();
    res.json({ message: 'Password changed successfully' });
  } catch (e) {
    res.status(500).json({ message: 'Could not change password' });
  }
});

module.exports = router;

// utils/ensureAdmin.js — makes sure an administrator account exists.
//
// Why: on the live (Railway) database nobody can run the seed script easily,
// so there is no admin to log in with. If you set these two variables on the
// backend service, the server creates the admin by itself when it starts:
//   ADMIN_EMAIL=your admin email
//   ADMIN_PASSWORD=a strong password (at least 8 characters)
// To reset a forgotten admin password, also set ADMIN_RESET=true for one
// restart, then remove it.
const bcrypt = require('bcryptjs');
const { User } = require('../models');

module.exports = async function ensureAdmin() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || !password) return;
  if (password.length < 8) {
    console.log('⚠️  ADMIN_PASSWORD must be at least 8 characters — admin not created.');
    return;
  }
  try {
    const existing = await User.findOne({ where: { email } });
    if (!existing) {
      await User.create({
        fullName: 'Blaisetech Admin',
        email,
        phone: process.env.ADMIN_PHONE || '08000000000',
        password: await bcrypt.hash(password, 10),
        role: 'admin',
        isActive: true,
        accountSetupComplete: true,
      });
      console.log(`✅ Admin account created for ${email}`);
    } else {
      const updates = { role: 'admin', isActive: true };
      if (process.env.ADMIN_RESET === 'true') updates.password = await bcrypt.hash(password, 10);
      await existing.update(updates);
      console.log(`✅ Admin account ready for ${email}${process.env.ADMIN_RESET === 'true' ? ' (password reset)' : ''}`);
    }
  } catch (err) {
    console.error('❌ Could not create/check the admin account:', err.message);
  }
};

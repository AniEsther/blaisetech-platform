// controllers/adminController.js — dashboard summary + admin-only account management.
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { Booking, Quotation, User, EmergencyRequest, Invoice, Order } = require('../models');
const { sendMail } = require('../utils/email');

// GET /api/admin/summary
async function getDashboardSummary(req, res, next) {
  try {
    const [totalCustomers, pendingBookings, pendingEmergencies, pendingQuotations, revenueResult, pendingOrders, pendingPayments, pendingOrderPayments] =
      await Promise.all([
        User.count({ where: { role: 'customer' } }),
        Booking.count({ where: { status: 'pending' } }),
        EmergencyRequest.count({ where: { status: 'pending' } }),
        Quotation.count({ where: { status: 'draft' } }),
        Invoice.sum('amountPaid'),
        Order.count({ where: { status: 'pending' } }),
        Invoice.count({ where: { status: 'pending_confirmation' } }),
        Order.count({ where: { paymentStatus: 'pending_confirmation' } }),
      ]);

    res.json({
      totalCustomers,
      pendingBookings,
      pendingEmergencies,
      pendingQuotations,
      pendingOrders,
      pendingPayments: pendingPayments + pendingOrderPayments,
      totalRevenue: revenueResult || 0,
    });
  } catch (err) { next(err); }
}

// Generates an easy-to-read temporary password, e.g. "Blaise-4827-Kp".
function generatePassword() {
  const letters = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ';
  const pick = () => letters[crypto.randomInt(letters.length)];
  return `Blaise-${crypto.randomInt(1000, 9999)}-${pick()}${pick()}`;
}

async function emailCredentials(technician, password, subject, intro) {
  const loginUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/login`;
  return sendMail({
    to: technician.email,
    subject,
    heading: `Hi ${technician.fullName}`,
    message: `${intro} Email: ${technician.email} — Password: ${password}. Please log in and change your password after your first login.`,
    ctaLabel: 'Log In',
    ctaUrl: loginUrl,
  });
}

// POST /api/admin/technicians — admin creates a technician account and gets
// the login details straight away (shown once in the dashboard, and also
// emailed when email is configured). If no password is typed, one is generated.
async function inviteTechnician(req, res, next) {
  try {
    const { fullName, email, phone } = req.body;
    let { password } = req.body;
    if (!fullName || !email) {
      return res.status(400).json({ message: 'Full name and email are required.' });
    }
    if (password && String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters (or leave it blank to generate one).' });
    }
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'An account with this email already exists.' });

    password = password || generatePassword();

    const technician = await User.create({
      fullName, email, phone,
      password: await bcrypt.hash(password, 10),
      role: 'technician',
      accountSetupComplete: true,
      isActive: true,
    });

    const emailSent = await emailCredentials(
      technician, password, 'Your Technician Login Details',
      "You've been added as a technician at Blaisetech Global Resources. Your login details:"
    );

    res.status(201).json({
      message: emailSent
        ? 'Technician created. Login details were also emailed to them.'
        : 'Technician created. Copy the login details below and give them to the technician.',
      technician: { id: technician.id, fullName: technician.fullName, email: technician.email },
      credentials: { email: technician.email, password },
    });
  } catch (err) { next(err); }
}

// GET /api/admin/technicians
async function getAllTechnicians(req, res, next) {
  try {
    const technicians = await User.findAll({
      where: { role: 'technician' },
      attributes: { exclude: ['password', 'resetPasswordToken', 'resetPasswordExpires'] },
    });
    res.json(technicians);
  } catch (err) { next(err); }
}

// PATCH /api/admin/technicians/:id/deactivate
// Revokes a technician's access without deleting their account — this
// keeps their task history and reports intact, but they can no longer
// log in (enforced immediately, not just on their next login attempt —
// see middleware/auth.js). Use this when someone resigns or is let go.
async function deactivateTechnician(req, res, next) {
  try {
    const technician = await User.findOne({ where: { id: req.params.id, role: 'technician' } });
    if (!technician) return res.status(404).json({ message: 'Technician not found.' });
    technician.isActive = false;
    await technician.save();
    res.json({ message: 'Access revoked. This technician can no longer log in.' });
  } catch (err) { next(err); }
}

// PATCH /api/admin/technicians/:id/reactivate
async function reactivateTechnician(req, res, next) {
  try {
    const technician = await User.findOne({ where: { id: req.params.id, role: 'technician' } });
    if (!technician) return res.status(404).json({ message: 'Technician not found.' });
    technician.isActive = true;
    await technician.save();
    res.json({ message: 'Access restored.' });
  } catch (err) { next(err); }
}

// PATCH /api/admin/technicians/:id/reset-password
// Sets a new password (typed by the admin, or generated) and returns it once.
// Also makes a technician who was only "invited" able to log in straight away.
async function resendTechnicianInvite(req, res, next) {
  try {
    const technician = await User.findOne({ where: { id: req.params.id, role: 'technician' } });
    if (!technician) return res.status(404).json({ message: 'Technician not found.' });

    let { password } = req.body || {};
    if (password && String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    }
    password = password || generatePassword();

    technician.password = await bcrypt.hash(password, 10);
    technician.accountSetupComplete = true;
    technician.resetPasswordToken = null;
    technician.resetPasswordExpires = null;
    await technician.save();

    const emailSent = await emailCredentials(
      technician, password, 'Your New Login Details',
      'Your password has been reset by the admin. Your login details:'
    );

    res.json({
      message: emailSent
        ? 'New password set and emailed to the technician.'
        : 'New password set. Copy the login details below and give them to the technician.',
      credentials: { email: technician.email, password },
    });
  } catch (err) { next(err); }
}

// PATCH /api/admin/technicians/:id — edit a technician's basic contact
// details.
async function updateTechnicianProfile(req, res, next) {
  try {
    const technician = await User.findOne({ where: { id: req.params.id, role: 'technician' } });
    if (!technician) return res.status(404).json({ message: 'Technician not found.' });

    const { fullName, email, phone } = req.body;
    if (email && email !== technician.email) {
      const existing = await User.findOne({ where: { email } });
      if (existing) return res.status(409).json({ message: 'Another account already uses this email.' });
      technician.email = email;
    }
    if (fullName) technician.fullName = fullName;
    if (phone !== undefined) technician.phone = phone;
    await technician.save();

    res.json({ message: 'Technician details updated.' });
  } catch (err) { next(err); }
}

module.exports = {
  getDashboardSummary, inviteTechnician, getAllTechnicians, deactivateTechnician, reactivateTechnician,
  resendTechnicianInvite, updateTechnicianProfile,
};

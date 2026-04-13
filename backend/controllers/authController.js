const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const pool = require('../config/db');

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your_email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your_email_password',
  },
});

// Register User
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: '⚠️ All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: '❌ Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: '❌ Password must be at least 6 characters' });
    }

    // Check if user exists
    const connection = await pool.getConnection();
    const [existingUser] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);

    if (existingUser.length > 0) {
      connection.release();
      return res.status(400).json({ message: '❌ User already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await connection.query(
      'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      [name, email, phone || null, hashedPassword]
    );
    connection.release();

    res.status(201).json({ message: '✅ User registered successfully' });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: '❌ Error registering user' });
  }
};

// Login User
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: '⚠️ Email and password are required' });
    }

    // Get user
    const connection = await pool.getConnection();
    const [user] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    connection.release();

    if (user.length === 0) {
      return res.status(401).json({ message: '❌ Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user[0].password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: '❌ Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user[0].id, email: user[0].email },
      process.env.JWT_SECRET || 'mysecretkey',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      message: '✅ Login successful',
      token,
      user: {
        id: user[0].id,
        name: user[0].name,
        email: user[0].email,
        phone: user[0].phone,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: '❌ Error logging in' });
  }
};

// Forgot Password
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: '⚠️ Email is required' });
    }

    const connection = await pool.getConnection();
    const [user] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);

    if (user.length === 0) {
      connection.release();
      return res.status(404).json({ message: '❌ User not found' });
    }

    // Generate reset token
    const resetToken = jwt.sign(
      { id: user[0].id, email: user[0].email },
      process.env.JWT_SECRET || 'mysecretkey',
      { expiresIn: '1h' }
    );

    // Store reset token in database
    const resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await connection.query(
      'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
      [resetToken, resetTokenExpiry, user[0].id]
    );
    connection.release();

    // Send reset email
    const resetLink = `http://localhost:3000/reset-password/${resetToken}`;
    await transporter.sendMail({
      to: email,
      subject: '🔐 Password Reset Request',
      html: `
        <h2>Password Reset</h2>
        <p>Click the link below to reset your password:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>This link expires in 1 hour.</p>
      `,
    });

    res.json({ message: '✅ Password reset link sent to email' });
  } catch (error) {
    console.error('Forgot Password error:', error);
    res.status(500).json({ message: '❌ Error sending reset email' });
  }
};

// Reset Password
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword, confirmPassword } = req.body;

    if (!token || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: '⚠️ All fields are required' });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: '❌ Passwords do not match' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: '❌ Password must be at least 6 characters' });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'mysecretkey');
    } catch {
      return res.status(400).json({ message: '❌ Invalid or expired token' });
    }

    const connection = await pool.getConnection();
    const [user] = await connection.query(
      'SELECT * FROM users WHERE id = ? AND reset_token = ? AND reset_token_expiry > NOW()',
      [decoded.id, token]
    );

    if (user.length === 0) {
      connection.release();
      return res.status(400).json({ message: '❌ Invalid or expired token' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await connection.query(
      'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
      [hashedPassword, decoded.id]
    );
    connection.release();

    res.json({ message: '✅ Password reset successfully' });
  } catch (error) {
    console.error('Reset Password error:', error);
    res.status(500).json({ message: '❌ Error resetting password' });
  }
};

// Get Current User
exports.getCurrentUser = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [user] = await connection.query('SELECT id, name, email, phone, created_at FROM users WHERE id = ?', [
      req.userId,
    ]);
    connection.release();

    if (user.length === 0) {
      return res.status(404).json({ message: '❌ User not found' });
    }

    res.json({
      message: '✅ User fetched successfully',
      user: user[0],
    });
  } catch (error) {
    console.error('Get Current User error:', error);
    res.status(500).json({ message: '❌ Error fetching user' });
  }
};

const UserModel = require('../models/userModel');
const EmailService = require('../services/emailService');

class AuthController {
  async register(req, res) {
    try {
      const { email, password, username } = req.validatedData;

      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }

      const user = await UserModel.createUser(email, password, username);
      const verificationToken = EmailService.generateVerificationToken();
      await UserModel.setVerificationToken(user.id, verificationToken);
      await EmailService.sendVerificationEmail(email, verificationToken);

      res.status(201).json({
        success: true,
        message: 'Registration successful! Please check your email to verify your account.',
        data: {
          id: user.id,
          email: user.email,
          username: user.username,
          createdAt: user.created_at
        }
      });

    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.message === 'Email already exists') {
        return res.status(409).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }

      res.status(500).json({
        success: false,
        message: 'Registration failed. Please try again later.',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { token } = req.query;

      if (!token) {
        return res.status(400).json({
          success: false,
          message: 'Verification token is required'
        });
      }

      const user = await UserModel.verifyEmail(token);

      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired verification token'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Email verified successfully! You can now log in.',
        data: {
          email: user.email,
          verified: user.is_email_verified
        }
      });

    } catch (error) {
      console.error('Email verification error:', error);
      res.status(500).json({
        success: false,
        message: 'Email verification failed. Please try again.'
      });
    }
  }
}

module.exports = new AuthController();

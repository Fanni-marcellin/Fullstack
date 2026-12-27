import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';
import emailService from '../services/emailService.js';

const prisma = new PrismaClient();

class AuthController {
  // Admin registration
  async registerAdmin(req, res) {
    try {
      const { email, password } = req.body;

      // Check if admin already exists
      const existingAdmin = await prisma.admin.findUnique({
        where: { email }
      });

      if (existingAdmin) {
        return res.status(400).json({ error: 'Admin already exists' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create admin
      const admin = await prisma.admin.create({
        data: {
          email,
          password: hashedPassword
        }
      });

      res.status(201).json({ 
        message: 'Admin created successfully',
        admin: { id: admin.id, email: admin.email }
      });
    } catch (error) {
      console.error('Register admin error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Admin login
  async loginAdmin(req, res) {
    try {
      const { email, password } = req.body;

      // Find admin
      const admin = await prisma.admin.findUnique({
        where: { email }
      });

      if (!admin) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT
      const token = jwt.sign(
        { id: admin.id, email: admin.email, userType: 'ADMIN' },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: admin.id,
          email: admin.email,
          userType: 'ADMIN'
        }
      });
    } catch (error) {
      console.error('Login admin error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // User registration
  async registerUser(req, res) {
    try {
      const { email, firstName, lastName, role } = req.body;

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email }
      });

      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
      }

      // Create user with pending status
      const user = await prisma.user.create({
        data: {
          email,
          firstName,
          lastName,
          role,
          status: 'PENDING'
        }
      });

      // Send notification to admin (optional)
      // await emailService.notifyAdminNewUser(user);

      res.status(201).json({ 
        message: 'Registration request submitted. Waiting for admin approval.',
        user: { 
          id: user.id, 
          email: user.email, 
          firstName: user.firstName,
          lastName: user.lastName,
          status: user.status
        }
      });
    } catch (error) {
      console.error('Register user error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // User login
  async loginUser(req, res) {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await prisma.user.findUnique({
        where: { email }
      });

      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Check if user is approved
      if (user.status !== 'APPROVED') {
        return res.status(401).json({ 
          error: user.status === 'PENDING' ? 'Account pending approval' : 'Account rejected'
        });
      }

      // Check if password is set
      if (!user.password) {
        return res.status(401).json({ error: 'Password not set. Check your email for activation code.' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, userType: 'USER' },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          userType: 'USER'
        }
      });
    } catch (error) {
      console.error('Login user error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Forgot password
  async forgotPassword(req, res) {
    try {
      const { email, userType } = req.body;

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date(Date.now() + 3600000); // 1 hour

      // Save reset token
      await prisma.passwordReset.create({
        data: {
          email,
          token: resetToken,
          userType,
          expiresAt
        }
      });

      // Send reset email
      await emailService.sendPasswordResetEmail(email, resetToken);

      res.json({ message: 'Password reset email sent' });
    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Reset password
  async resetPassword(req, res) {
    try {
      const { token, password } = req.body;

      // Find reset token
      const resetRecord = await prisma.passwordReset.findUnique({
        where: { token }
      });

      if (!resetRecord || resetRecord.expiresAt < new Date()) {
        return res.status(400).json({ error: 'Invalid or expired reset token' });
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Update password based on user type
      if (resetRecord.userType === 'ADMIN') {
        await prisma.admin.update({
          where: { email: resetRecord.email },
          data: { password: hashedPassword }
        });
      } else {
        await prisma.user.update({
          where: { email: resetRecord.email },
          data: { password: hashedPassword }
        });
      }

      // Delete reset token
      await prisma.passwordReset.delete({
        where: { token }
      });

      res.json({ message: 'Password reset successfully' });
    } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get profile
  async getProfile(req, res) {
    try {
      const { userType, id } = req.user;

      let profile;
      if (userType === 'ADMIN') {
        profile = await prisma.admin.findUnique({
          where: { id },
          select: { id: true, email: true, createdAt: true }
        });
      } else {
        profile = await prisma.user.findUnique({
          where: { id },
          select: { 
            id: true, 
            email: true, 
            firstName: true, 
            lastName: true, 
            role: true,
            createdAt: true 
          }
        });
      }

      res.json({ profile: { ...profile, userType } });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Update profile
  async updateProfile(req, res) {
    try {
      const { userType, id } = req.user;
      const { currentPassword, newPassword, ...otherData } = req.body;

      let updatedProfile;

      if (userType === 'ADMIN') {
        const updateData = { ...otherData };
        
        if (newPassword) {
          // Verify current password
          const admin = await prisma.admin.findUnique({ where: { id } });
          const isValidPassword = await bcrypt.compare(currentPassword, admin.password);
          
          if (!isValidPassword) {
            return res.status(400).json({ error: 'Current password is incorrect' });
          }
          
          updateData.password = await bcrypt.hash(newPassword, 12);
        }

        updatedProfile = await prisma.admin.update({
          where: { id },
          data: updateData,
          select: { id: true, email: true, createdAt: true }
        });
      } else {
        const updateData = { ...otherData };
        
        if (newPassword) {
          // Verify current password
          const user = await prisma.user.findUnique({ where: { id } });
          const isValidPassword = await bcrypt.compare(currentPassword, user.password);
          
          if (!isValidPassword) {
            return res.status(400).json({ error: 'Current password is incorrect' });
          }
          
          updateData.password = await bcrypt.hash(newPassword, 12);
        }

        updatedProfile = await prisma.user.update({
          where: { id },
          data: updateData,
          select: { 
            id: true, 
            email: true, 
            firstName: true, 
            lastName: true, 
            role: true,
            createdAt: true 
          }
        });
      }

      res.json({ 
        message: 'Profile updated successfully',
        profile: { ...updatedProfile, userType }
      });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new AuthController();
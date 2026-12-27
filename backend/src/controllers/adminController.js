import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import emailService from '../services/emailService.js';

const prisma = new PrismaClient();

class AdminController {
  // Get all users
  async getAllUsers(req, res) {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          status: true,
          createdAt: true
        },
        orderBy: { createdAt: 'desc' }
      });

      res.json({ users });
    } catch (error) {
      console.error('Get all users error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get pending users
  async getPendingUsers(req, res) {
    try {
      const pendingUsers = await prisma.user.findMany({
        where: { status: 'PENDING' },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          createdAt: true
        },
        orderBy: { createdAt: 'desc' }
      });

      res.json({ users: pendingUsers });
    } catch (error) {
      console.error('Get pending users error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Approve user
  async approveUser(req, res) {
    try {
      const { userId } = req.params;

      // Generate approval code
      const approvalCode = crypto.randomBytes(16).toString('hex');
      const tempPassword = crypto.randomBytes(8).toString('hex');
      const hashedTempPassword = await bcrypt.hash(tempPassword, 12);

      // Update user status
      const user = await prisma.user.update({
        where: { id: userId },
        data: {
          status: 'APPROVED',
          approvalCode,
          password: hashedTempPassword
        }
      });

      // Send approval email with temporary password
      await emailService.sendApprovalEmail(user.email, approvalCode, tempPassword);

      res.json({ 
        message: 'User approved successfully',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          status: user.status
        }
      });
    } catch (error) {
      console.error('Approve user error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Reject user
  async rejectUser(req, res) {
    try {
      const { userId } = req.params;
      const { reason } = req.body;

      // Update user status
      const user = await prisma.user.update({
        where: { id: userId },
        data: { status: 'REJECTED' }
      });

      // Send rejection email
      await emailService.sendRejectionEmail(user.email, reason || 'No reason provided');

      res.json({ 
        message: 'User rejected successfully',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          status: user.status
        }
      });
    } catch (error) {
      console.error('Reject user error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Delete user
  async deleteUser(req, res) {
    try {
      const { userId } = req.params;

      await prisma.user.delete({
        where: { id: userId }
      });

      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      console.error('Delete user error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get dashboard stats
  async getDashboardStats(req, res) {
    try {
      const totalUsers = await prisma.user.count();
      const pendingUsers = await prisma.user.count({ where: { status: 'PENDING' } });
      const approvedUsers = await prisma.user.count({ where: { status: 'APPROVED' } });
      const rejectedUsers = await prisma.user.count({ where: { status: 'REJECTED' } });

      const recentUsers = await prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          status: true,
          createdAt: true
        }
      });

      res.json({
        stats: {
          totalUsers,
          pendingUsers,
          approvedUsers,
          rejectedUsers
        },
        recentUsers
      });
    } catch (error) {
      console.error('Get dashboard stats error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new AdminController();
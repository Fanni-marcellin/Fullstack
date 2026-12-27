import express from 'express';
import adminController from '../controllers/adminController.js';
import { authenticateToken, requireAdmin }  from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and admin privileges
router.use(authenticateToken);
router.use(requireAdmin);

// User management
router.get('/users', adminController.getAllUsers);
router.get('/users/pending', adminController.getPendingUsers);
router.post('/users/:userId/approve', adminController.approveUser);
router.post('/users/:userId/reject', adminController.rejectUser);
router.delete('/users/:userId', adminController.deleteUser);

// Dashboard stats
router.get('/dashboard/stats', adminController.getDashboardStats);

export default router;
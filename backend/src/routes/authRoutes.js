import express from 'express';
import authController from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Admin authentication
router.post('/admin/register', authController.registerAdmin);
router.post('/admin/login', authController.loginAdmin);

// User authentication
router.post('/user/register', authController.registerUser);
router.post('/user/login', authController.loginUser);

// Password reset
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

// Protected routes
router.get('/profile', authenticateToken, authController.getProfile);
router.put('/profile', authenticateToken, authController.updateProfile);

export default router;
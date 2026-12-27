import express from 'express';
import userController from '../controllers/userController.js';
import { authenticateToken, requireUser } from '../middleware/auth.js';

const router = express.Router();

// All user routes require authentication and user privileges
router.use(authenticateToken);
router.use(requireUser);

// User dashboard
router.get('/dashboard', userController.getDashboard);

// User notes/grades
router.get('/notes', userController.getUserNotes);

export default router;
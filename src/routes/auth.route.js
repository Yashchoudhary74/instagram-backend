import express from 'express';
const router = express.Router();
import {register} from '../controllers/authController.js';

// Register route
router.post('/api/auth/login', register);

export default router;

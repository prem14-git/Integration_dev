import express from 'express';
import { validateApiKey } from '../controllers/auth.controller.js';

const router = express.Router();

// Validate API key
router.post('/validate', validateApiKey);

export default router; 
import express from 'express';
import { getActors, getActorSchema, executeActor } from '../controllers/apify.controller.js';

const router = express.Router();

// Get user's actors
router.post('/actors', getActors);

// Get actor schema/details
router.post('/actors/:actorId/schema', getActorSchema);

// Execute actor
router.post('/actors/:actorId/execute', executeActor);

export default router; 
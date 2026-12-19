import { Router } from 'express';
import { createContactMessage, getHealthStatus } from '../controllers/contactController.ts';

const router = Router();

router.get('/health', getHealthStatus);
router.post('/contact', createContactMessage);

export default router;

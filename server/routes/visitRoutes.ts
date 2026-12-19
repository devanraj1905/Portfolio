import { Router } from 'express';
import { recordVisit } from '../controllers/visitController.ts';

const router = Router();

router.post('/visit', (req, res, next) => recordVisit(req, res, next));

export default router;

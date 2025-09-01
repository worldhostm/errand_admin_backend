import { Router } from 'express';
import { getDashboardStats, getRecentErrands } from '../controllers/dashboardController';

const router = Router();

router.get('/stats', getDashboardStats);
router.get('/recent-errands', getRecentErrands);

export default router;
import { Router } from 'express';
import { 
  getAllErrands, 
  getErrandById, 
  createErrand, 
  updateErrand, 
  deleteErrand 
} from '../controllers/errandController';

const router = Router();

router.get('/', getAllErrands);
router.get('/:id', getErrandById);
router.post('/', createErrand);
router.put('/:id', updateErrand);
router.delete('/:id', deleteErrand);

export default router;
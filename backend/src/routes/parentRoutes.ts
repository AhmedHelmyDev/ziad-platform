import { Router } from 'express';
import { getMyChildInfo } from '../controllers/parentController';
import { authenticateToken, authorizeRoles } from '../middlewares/auth';

const router = Router();

router.use(authenticateToken);
router.use(authorizeRoles('parent'));

router.get('/child', getMyChildInfo);

export default router;

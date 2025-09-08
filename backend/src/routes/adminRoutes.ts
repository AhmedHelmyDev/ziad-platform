import { Router } from 'express';
import { addTeacher, getTeachers, addStudentAndParent } from '../controllers/adminController';
import { authenticateToken, authorizeRoles } from '../middlewares/auth';

const router = Router();

router.use(authenticateToken);
router.use(authorizeRoles('admin'));

router.post('/teachers', addTeacher);
router.get('/teachers', getTeachers);
router.post('/students', addStudentAndParent);

export default router;

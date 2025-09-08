import { Router } from 'express';
import { getMyStudents, addAttendance, getStudentAttendance, addGrade, getStudentGrades } from '../controllers/teacherController';
import { authenticateToken, authorizeRoles } from '../middlewares/auth';

const router = Router();

router.use(authenticateToken);
router.use(authorizeRoles('teacher'));

router.get('/students', getMyStudents);
router.post('/attendance', addAttendance);
router.get('/attendance/:studentId', getStudentAttendance);
router.post('/grades', addGrade);
router.get('/grades/:studentId', getStudentGrades);

export default router;

import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import { findParentByUserId } from '../models/Parent';
import { findStudentById } from '../models/Student';
import { findAttendanceByStudentId } from '../models/Attendance';
import { findGradesByStudentId } from '../models/Grade';
import { findPaymentsByStudentId } from '../models/Payment';

export async function getMyChildInfo(req: AuthRequest, res: Response) {
  if (!req.user) return res.sendStatus(401);
  const parent = await findParentByUserId(req.user.id);
  if (!parent) return res.status(404).send('Parent not found');

  const student = await findStudentById(parent.studentId);
  if (!student) return res.status(404).send('Student not found');

  const attendance = await findAttendanceByStudentId(student.id as number);
  const grades = await findGradesByStudentId(student.id as number);
  const payments = await findPaymentsByStudentId(student.id as number);

  res.json({ student, attendance, grades, payments });
}

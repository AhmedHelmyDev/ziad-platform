import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import { findStudentsByTeacherId } from '../models/Student';
import { createAttendance, findAttendanceByStudentId } from '../models/Attendance';
import { createGrade, findGradesByStudentId } from '../models/Grade';
import { findTeacherByUserId } from '../models/Teacher';

export async function getMyStudents(req: AuthRequest, res: Response) {
  if (!req.user) return res.sendStatus(401);
  const teacher = await findTeacherByUserId(req.user.id);
  if (!teacher) return res.status(404).send('Teacher not found');
  const students = await findStudentsByTeacherId(teacher.id as number);
  res.json(students);
}

export async function addAttendance(req: AuthRequest, res: Response) {
  const { studentId, date, status } = req.body;
  const attendanceId = await createAttendance({ studentId, date, status });
  res.status(201).json({ attendanceId });
}

export async function getStudentAttendance(req: AuthRequest, res: Response) {
  const { studentId } = req.params;
  const attendance = await findAttendanceByStudentId(parseInt(studentId));
  res.json(attendance);
}

export async function addGrade(req: AuthRequest, res: Response) {
  const { studentId, subject, grade } = req.body;
  const gradeId = await createGrade({ studentId, subject, grade });
  res.status(201).json({ gradeId });
}

export async function getStudentGrades(req: AuthRequest, res: Response) {
  const { studentId } = req.params;
  const grades = await findGradesByStudentId(parseInt(studentId));
  res.json(grades);
}

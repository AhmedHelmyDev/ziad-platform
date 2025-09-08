import db from '../db';

export interface Attendance {
  id?: number;
  studentId: number;
  date: string;
  status: 'present' | 'absent';
}

export function createAttendance(attendance: Attendance) {
  const stmt = db.prepare('INSERT INTO attendance (studentId, date, status) VALUES (?, ?, ?)');
  const result = stmt.run(
    attendance.studentId,
    attendance.date,
    attendance.status
  );
  return result.lastInsertRowid;
}

export function findAttendanceByStudentId(studentId: number): Attendance[] {
  const stmt = db.prepare('SELECT * FROM attendance WHERE studentId = ?');
  return stmt.all(studentId) as Attendance[];
}

import db from '../db';

export interface Grade {
  id?: number;
  studentId: number;
  subject: string;
  grade: number;
}

export function createGrade(grade: Grade) {
  const stmt = db.prepare('INSERT INTO grades (studentId, subject, grade) VALUES (?, ?, ?)');
  const result = stmt.run(
    grade.studentId,
    grade.subject,
    grade.grade
  );
  return result.lastInsertRowid;
}

export function findGradesByStudentId(studentId: number): Grade[] {
  const stmt = db.prepare('SELECT * FROM grades WHERE studentId = ?');
  return stmt.all(studentId) as Grade[];
}

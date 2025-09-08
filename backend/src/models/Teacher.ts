import db from '../db';

export interface Teacher {
  id?: number;
  userId: number;
  firstName: string;
  lastName: string;
}

export function createTeacher(teacher: Teacher) {
  const stmt = db.prepare('INSERT INTO teachers (userId, firstName, lastName) VALUES (?, ?, ?)');
  const result = stmt.run(teacher.userId, teacher.firstName, teacher.lastName);
  return result.lastInsertRowid;
}

export function findTeacherByUserId(userId: number): Teacher | undefined {
  const stmt = db.prepare('SELECT * FROM teachers WHERE userId = ?');
  return stmt.get(userId) as Teacher | undefined;
}

export function getAllTeachers(): Teacher[] {
  const stmt = db.prepare('SELECT * FROM teachers');
  return stmt.all() as Teacher[];
}

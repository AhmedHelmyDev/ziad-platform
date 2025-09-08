import db from '../db';

export interface Student {
  id?: number;
  firstName: string;
  lastName: string;
  teacherId: number;
  parentId?: number;
}

export function createStudent(student: Student) {
  const stmt = db.prepare('INSERT INTO students (firstName, lastName, teacherId, parentId) VALUES (?, ?, ?, ?)');
  const result = stmt.run(
    student.firstName,
    student.lastName,
    student.teacherId,
    student.parentId
  );
  return result.lastInsertRowid;
}

export function findStudentsByTeacherId(teacherId: number): Student[] {
  const stmt = db.prepare('SELECT * FROM students WHERE teacherId = ?');
  return stmt.all(teacherId) as Student[];
}

export function findStudentById(id: number): Student | undefined {
  const stmt = db.prepare('SELECT * FROM students WHERE id = ?');
  return stmt.get(id) as Student | undefined;
}

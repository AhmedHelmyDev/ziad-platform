import db from '../db';

export interface Parent {
  id?: number;
  userId: number;
  firstName: string;
  lastName: string;
  studentId: number;
}

export function createParent(parent: Parent) {
  const stmt = db.prepare('INSERT INTO parents (userId, firstName, lastName, studentId) VALUES (?, ?, ?, ?)');
  const result = stmt.run(
    parent.userId,
    parent.firstName,
    parent.lastName,
    parent.studentId
  );
  return result.lastInsertRowid;
}

export function findParentByUserId(userId: number): Parent | undefined {
  const stmt = db.prepare('SELECT * FROM parents WHERE userId = ?');
  return stmt.get(userId) as Parent | undefined;
}

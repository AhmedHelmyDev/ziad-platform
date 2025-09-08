import db from '../db';

export interface User {
  id?: number;
  username: string;
  password?: string;
  role: 'admin' | 'teacher' | 'parent';
}

export function createUser(user: User) {
  const stmt = db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)');
  const result = stmt.run(user.username, user.password, user.role);
  return result.lastInsertRowid;
}

export function findUserByUsername(username: string): User | undefined {
  const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
  return stmt.get(username) as User | undefined;
}

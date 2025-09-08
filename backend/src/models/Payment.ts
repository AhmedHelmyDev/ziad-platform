import db from '../db';

export interface Payment {
  id?: number;
  studentId: number;
  amount: number;
  status: 'paid' | 'unpaid';
  dueDate: string;
}

export function createPayment(payment: Payment) {
  const stmt = db.prepare('INSERT INTO payments (studentId, amount, status, dueDate) VALUES (?, ?, ?, ?)');
  const result = stmt.run(
    payment.studentId,
    payment.amount,
    payment.status,
    payment.dueDate
  );
  return result.lastInsertRowid;
}

export function findPaymentsByStudentId(studentId: number): Payment[] {
  const stmt = db.prepare('SELECT * FROM payments WHERE studentId = ?');
  return stmt.all(studentId) as Payment[];
}

import bcrypt from 'bcryptjs';
import { createUser } from '../models/User';
import db from './index';

async function seed() {
  await db.exec('DELETE FROM users');

  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  await createUser({
    username: process.env.ADMIN_USERNAME || 'admin',
    password: hashedPassword,
    role: 'admin'
  });

  console.log('Admin user created');
}

seed();

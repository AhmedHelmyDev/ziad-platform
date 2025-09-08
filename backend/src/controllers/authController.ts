import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findUserByUsername } from '../models/User';

export async function login(req: Request, res: Response) {
  const { username, password } = req.body;

  const user = await findUserByUsername(username);
  if (!user || !user.password) {
    return res.status(400).send('Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).send('Invalid credentials');
  }

  const token = jwt.sign({ username: user.username, role: user.role }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '1h'
  });

  res.json({ token });
}

import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { createUser, User } from '../models/User';
import { createTeacher, getAllTeachers } from '../models/Teacher';
import { createParent } from '../models/Parent';
import { createStudent } from '../models/Student';

export async function addTeacher(req: Request, res: Response) {
  const { username, password, firstName, lastName } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user: User = { username, password: hashedPassword, role: 'teacher' };
  const userId = Number(await createUser(user));
  if (userId) {
    const teacherId = await createTeacher({ userId: userId, firstName, lastName });
    res.status(201).json({ teacherId });
  } else {
    res.status(500).send('Error creating teacher');
  }
}

export async function getTeachers(req: Request, res: Response) {
  const teachers = await getAllTeachers();
  res.json(teachers);
}

export async function addStudentAndParent(req: Request, res: Response) {
  const { studentFirstName, studentLastName, teacherId, parentFirstName, parentLastName, parentUsername } = req.body;

  // For simplicity, auto-generate a password for the parent
  const parentPassword = Math.random().toString(36).slice(-8);
  const hashedParentPassword = await bcrypt.hash(parentPassword, 10);

  const parentUser: User = { username: parentUsername, password: hashedParentPassword, role: 'parent' };
  const parentUserId = Number(await createUser(parentUser));

  if (parentUserId) {
    const student = { firstName: studentFirstName, lastName: studentLastName, teacherId, parentId: parentUserId };
    const studentId = Number(await createStudent(student));

    if (studentId) {
      const parentId = Number(await createParent({ userId: parentUserId, firstName: parentFirstName, lastName: parentLastName, studentId: studentId }));
      res.status(201).json({ studentId, parentId, parentPassword });
    } else {
      res.status(500).send('Error creating student');
    }
  } else {
    res.status(500).send('Error creating parent user');
  }
}

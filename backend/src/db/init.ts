import db from './index';
import {
  CREATE_USERS_TABLE,
  CREATE_TEACHERS_TABLE,
  CREATE_STUDENTS_TABLE,
  CREATE_PARENTS_TABLE,
  CREATE_ATTENDANCE_TABLE,
  CREATE_GRADES_TABLE,
  CREATE_PAYMENTS_TABLE
} from './schema';

async function initDb() {
  await db.exec(CREATE_USERS_TABLE);
  await db.exec(CREATE_TEACHERS_TABLE);
  await db.exec(CREATE_STUDENTS_TABLE);
  await db.exec(CREATE_PARENTS_TABLE);
  await db.exec(CREATE_ATTENDANCE_TABLE);
  await db.exec(CREATE_GRADES_TABLE);
  await db.exec(CREATE_PAYMENTS_TABLE);
  console.log('Database initialized');
}

initDb();

require('dotenv').config();

const bcrypt = require('bcryptjs');
const { connectDb } = require('./config/db');
const User = require('./models/User');

async function upsertUser({ name, email, role, password }) {
  const normalizedEmail = email.toLowerCase();
  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.findOneAndUpdate(
    { email: normalizedEmail },
    { name, email: normalizedEmail, role, passwordHash },
    { upsert: true, new: true }
  );

  return user;
}

async function main() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/academicscheduler';

  if (!process.env.JWT_SECRET) {
    console.error('Missing JWT_SECRET. Create server/.env (or copy server/.env.example).');
    process.exit(1);
  }

  await connectDb(mongoUri);

  const admin = await upsertUser({
    name: 'Admin User',
    email: 'admin@mitsgwalior.in',
    role: 'admin',
    password: 'Admin@2025'
  });

  const faculty = await upsertUser({
    name: 'Faculty User',
    email: 'faculty@mitsgwalior.in',
    role: 'faculty',
    password: 'Faculty@2025'
  });

  const student = await upsertUser({
    name: 'Student User',
    email: 'student@mitsgwl.ac.in',
    role: 'student',
    password: 'Student@2025'
  });

  console.log('Seeded users:');
  console.log(`- admin:   ${admin.email} (Admin@2025)`);
  console.log(`- faculty: ${faculty.email} (Faculty@2025)`);
  console.log(`- student: ${student.email} (Student@2025)`);

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

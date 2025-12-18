require('dotenv').config();

const app = require('./app');
const { connectDb } = require('./config/db');

async function main() {
  const port = Number(process.env.PORT || 5000);
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/academicscheduler';

  if (!process.env.JWT_SECRET) {
    // eslint-disable-next-line no-console
    console.error('Missing JWT_SECRET. Create server/.env (or copy server/.env.example).');
    process.exit(1);
  }

  await connectDb(mongoUri);

  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API server listening on http://localhost:${port}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { ensureSeeded } from './seed/seedData.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await connectDB();
    console.log('MongoDB connected successfully.');
    await ensureSeeded();

    const app = createApp();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`AUREUS STUDIOS API running on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start backend server:', err.message);
    process.exit(1);
  }
}

startServer();

import 'dotenv/config'; // keep this as the FIRST import, see note below
import express from "express";
import cors from 'cors';
import cookieParser from "cookie-parser";

import { router as tlcCustomersRouter } from "./routes/tlc/main";
import { router as taxCustomersRouter } from "./routes/tax/main";
import { router as userRouter } from './routes/user/main';

import { connectDb, disconnectDb } from "./database/main";

const app = express();

app.disable('x-powered-by');

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim());

app.use(cors({
  origin: (origin, cb) => {
    // allow no-origin requests (curl, server-to-server) and whitelisted origins
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));

app.use('/api/tax', taxCustomersRouter);
app.use('/api/tlc', tlcCustomersRouter);
app.use('/api/user', userRouter);

app.listen(8080, () => {
  console.log("Listening on port 8080");
});

(async () => {
  try {
    await connectDb();
    const server = app.listen(8081, () => console.log(`Listening on ${8081}`));

    const shutdown = async (signal) => {
      console.log(`${signal} received, shutting down`);
      server.close(async () => {
        await disconnectDb();
        process.exit(0);
      });
    };
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    console.error('Failed to start:', err.message);
    process.exit(1);
  }
})();

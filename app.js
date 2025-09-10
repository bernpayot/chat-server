import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import authRouter from './routes/authRouter.js';
import { requireAuth } from './middlewares/auth.js';

const app = express();

const PORT = process.env.PORT || 4000;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/', (_req, res) => res.send('OK'));

app.use('/api/auth', authRouter);

app.get('/api/me', requireAuth, (req, res) => {
    res.json({ user: req.user });
});

app.listen(PORT, () => {
    console.log(`HTTP server on PORT ${PORT}`);
});




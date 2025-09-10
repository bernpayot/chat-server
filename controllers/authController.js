import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, findByEmail, publicUser } from '../models/user.js';

function signToken(user) {
    return jwt.sign(
        { sub: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn : '7d' }
    );
}

export async function register(req, res) {
    try {
        const { email, password, name } = req.body || {};
        if (!email || !password) return res.status(400).json({ error: 'Email and password required.'});
        if (findByEmail(email)) return res.status(409).json({ error: 'Email already in use' });

        const passwordHash = await bcrypt.hash(password, 10);
        const user = createUser({ email, name, passwordHash });
        const token = signToken(user);
        res.status(201).json({ user: publicUser(user), token });
    } catch (e) {
        res.status(500).json({ error: 'Registration failed' });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body || {};
        const user = findByEmail(email || '');
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const ok = await bcrypt.compare(password || '', user.passwordHash);
        if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

        const token = signToken(user);
        res.json({ user: publicUser(user), token });
    } catch (e) {
        res.status(500).json({ error: 'Login failed' });
    }
}
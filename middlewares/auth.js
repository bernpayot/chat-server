import jwt from 'jsonwebtoken';
import { findById, publicUser } from '../models/user.js';

export function requireAuth(req, res, next) {
    try {
        const auth = req.headers.authorization || '';
        const [scheme, token] = auth.split(' ');
        if (scheme !== 'Bearer' || !token) {
            return res.status(401).json({ error: 'Missing or invalid Authorization header'});
        }
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = findById(payload.sub);
        if (!user) return res.status(401).json({ error: 'User not found' });

        req.user = publicUser(user);
        req.auth = { userId: user.id, email: user.email, tokenPayload: payload };
        next();
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}
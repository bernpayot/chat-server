import { randomUUID } from 'node:crypto';

const users = [];

export function createUser({ email, name, passwordHash }) {
    const user = {
        id: randomUUID(),
        email: email.toLowerCase(),
        name: name || email.split('@')[0],
        passwordHash,
        createdAt: new Date().toISOString(),
    };
    users.push(user);
    return user;
}

export function findByEmail(email) {
    return users.find(u => u.email === email.toLowerCase());
}

export function findById(id) {
    return users.find( u => u.id === id);
}

export function publicUser(user) {
    if (!user) return null;
}

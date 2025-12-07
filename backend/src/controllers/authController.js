import bycript from 'bcrypt';
import jwt from 'jsonwebtoken';
import { findByEmail, createUser } from '../models/user.js';

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = await findByEmail(email);

  if (existingUser) {
    return res.status(400).json({ message: 'Email already in use' });
  }

  const hashedPassword = await bycript.hash(password, 10);
  const userId = await createUser(name, email, hashedPassword);

    res.status(201).json({ message: 'User registered successfully', userId });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await findByEmail(email);
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bycript.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
};
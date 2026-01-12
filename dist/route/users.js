import express from 'express';
import bcrypt from 'bcrypt';
import { prisma } from '../client.js';
const router = express.Router();
router.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({
                message: 'invalid inputs'
            });
        }
        const user = await prisma.users.findFirst({ where: {
                username
            } });
        if (user) {
            return res.status(409).json({
                message: 'user already exists'
            });
        }
        const hashedPassword = await bcrypt.hash(password, 8);
        const User = prisma.users.create({
            data: {
                username,
                password: hashedPassword
            }
        });
        res.status(201).json({
            success: true,
            data: {
                "message": "User created successfully",
                "userId": (await User).id
            }
        });
    }
    catch (e) {
        console.error('Error in user signup', e);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
});
export default router;

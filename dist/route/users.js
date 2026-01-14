import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma.js';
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
                success: false,
                data: {
                    message: 'username already exists'
                }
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
router.post('/login', async (req, res) => {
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
        if (!user) {
            return res.status(401).json({
                data: {
                    message: 'user does not exist'
                }
            });
        }
        const comparePassword = await bcrypt.compare(password, user.password);
        if (!comparePassword) {
            return res.status(401).json({
                data: {
                    message: 'incorrect password'
                }
            });
        }
        const token = jwt.sign({
            username: user.username,
            userId: user.id
        }, process.env.JWTSECRET, {
            expiresIn: '3d'
        });
        res.status(200).json({
            success: true,
            data: {
                message: "login successful",
                token
            }
        });
    }
    catch (e) {
        console.error('Error in login user', e);
        res.status(500).json({
            message: 'Internal server error'
        });
    }
});
export default router;

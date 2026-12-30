import { Request, Response } from 'express';
import { getAuth } from 'firebase-admin/auth';
import app from '../config/firebase.js';
import  { User } from '../models/User.model.js';
import redis from  '../../../../shared/redis.js';

export const login = async (req: Request, res: Response) => {
    try {
        const {token} = req.body;

        const decodedToken = await getAuth(app).verifyIdToken(token);

            let user = await User.findOne({ firebaseId: decodedToken.uid });

            if (!user) {
                user = await User.create({
                    firebaseId: decodedToken.uid,
                    email: decodedToken.email||'',
                    name: decodedToken.name||'',
                });
            }

            const sessionId = `session:${user._id}`;
            await redis.set(sessionId, JSON.stringify({
                userId: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
            }), 'EX', 7*24*60*60); // Set session with 1 week expiration
            // Set a cookie with the session ID
            res.cookie('session', sessionId, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 7*24*60*60*1000, // 1 week
            });

            res.status(200).json({ message: 'Login successful', user: {
                userId: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
            } });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

export const logout = async (req: Request, res: Response) => {
    try {
        const sessionId = req.cookies.session;
        await redis.del(sessionId);
        res.clearCookie('session',{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
        });
        res.status(200).json({ success: true, message: 'Logout successful' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

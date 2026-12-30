import { Request, Response } from 'express';
import { getAuth } from 'firebase-admin/auth';
import app from '../config/firebase.js';
import  { User } from '../models/User.model.js';

export const login = async (req: Request, res: Response) => {
    try {
        const {token} = req.body;

        const decodedToken = await getAuth(app).verifyIdToken(token);

            let user = await User.findOne({ firebaseId: decodedToken.uid });

            if (!user) {
                user = new User({
                    firebaseId: decodedToken.uid,
                    email: decodedToken.email|| '',
                    name: decodedToken.name|| '',
                });
                await user.save();
            }
     
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

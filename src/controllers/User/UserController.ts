import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth';
import { UserModel, User } from '../../models/User';

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const users = await UserModel.getAllUsers();
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
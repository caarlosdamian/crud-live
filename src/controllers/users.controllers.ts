
import  { type Request, type Response } from 'express'; // Correct
import users from '../utils/dummyData.ts';

const getAllUsers = async (req: Request, res: Response) => {
  try {
    res.json(users);
  } catch (error) {}
};

export { getAllUsers };

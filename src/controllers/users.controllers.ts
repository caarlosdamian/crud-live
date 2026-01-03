import { type Request, type Response } from 'express'; // Correct
import db from '../lib/mysql.ts';

interface UserBody {
  name: string;
  username: string;
  email: string;
  role: string;
}

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const mysql = await db;
    const [users] = await mysql.query('SELECT * FROM `Users`');

    res.json({ data: users });
  } catch (error) {}
};

const createUser = async (req: Request<{}, UserBody>, res: Response) => {
  const { name, email } = req.body;
  try {
    const mysql = await db;

    const sql = 'INSERT INTO `users` (`name`, `email`) VALUES (?, ?)';
    const [result] = await mysql.query(sql, [name, email]);

    // const resd = await mysql.query('SELECT * FROM `Users`');

    // console.log('results', resd);

    res.json({ message: 'User Created' });
  } catch (error) {}
};

export { getAllUsers, createUser };

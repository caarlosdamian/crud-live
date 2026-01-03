import { type Request, type Response, Router } from 'express'; // Correct

import { getAllUsers } from '../controllers/users.controllers.ts';

const userRouter = Router();

userRouter.get('/', (req: Request, res: Response) => getAllUsers(req, res));

export { userRouter };

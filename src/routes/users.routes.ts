import { type Request, type Response, Router } from 'express'; // Correct

import { createUser, getAllUsers } from '../controllers/users.controllers.ts';

const userRouter = Router();

userRouter.get('/', (req: Request, res: Response) => getAllUsers(req, res));
userRouter.post('/', (req: Request, res: Response) => createUser(req, res));

export { userRouter };

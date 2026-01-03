import { Router } from 'express';
import { userRouter } from './users.routes.ts';

const router = Router();
router.use('/api/users', userRouter);

export default router;

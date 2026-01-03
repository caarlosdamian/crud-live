import { Router } from 'express';
import { userRouter } from './users.routes.ts';

const router = Router();
router.get('/ping', (_, res) => res.json('pong'));
router.use('/api/users', userRouter);

export default router;

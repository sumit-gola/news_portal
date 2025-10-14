import { Router } from 'express';
import { login } from '../controllers/authController';
import { getUsers as getUser } from '../controllers/User/UserController';
import { getEvents } from '../controllers/Viagogo/ViagogoEventController';

const router = Router();

router.post('/login', login);
router.get('/users', getUser);

router.get('/viagogo-events', getEvents);


export default router;
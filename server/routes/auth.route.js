import express from 'express';
import { getAllWorkers, loginController, registerController } from '../controllers/user.controller.js';


const router = express.Router();


// REGISTER
router.post('/register', registerController);


// LOGIN
router.post('/login', loginController);


// GET ALL WORKER
router.get('/workers', getAllWorkers);




export default router;

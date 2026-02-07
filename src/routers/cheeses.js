//Cheese Router
import { Router } from 'express';
import cheeseController from '../controllers/cheese.js';
import { checkTheCheese, isAuth } from '../services/validcheese.js';

const cheeseRouter = Router();

cheeseRouter.get('/', cheeseController.getAll);
cheeseRouter.get('/:cid', cheeseController.getOne);
//if user uploads data... VALIDATE!!!!
cheeseRouter.post('/', isAuth, checkTheCheese, cheeseController.addOne);

export default cheeseRouter;
//import this into index.js and tell it
//what routes to handle via app.use()

import { cheeses } from '../models/cheeses.js';

const getAll = (req, res) => {
  //return all the cheeses
  res.json({ results: cheeses });
};
const getOne = (req, res) => {
  //return one cheese based on /api/cheese/:cid
  const chz = cheeses.find((c) => c.id === req.params.cid);
  if (chz) {
    res.json({ result: chz });
  } else {
    // res.status(204).json({result: null});
    res.status(477).json({ error: 477, message: 'That cheese has become discombobulated.' });
  }
};
const addOne = (err, req, res, next) => {
  //IF 4 arguments are passed in
  //the FIRST argument will be the value from next(new Error())
  // if next(); is called like this then err will be undefined
  // if next(new Error()); then err will be an error object with props
  //add a new cheese REQUIRES app.use(express.json())
  let chz = {
    id: crypto.randomUUID(),
    name: req.body.name,
    price: req.body.price,
  };
  if (req.isValidated) {
    cheeses.push(chz);
    res.status(201).json({ result: chz });
  } else {
    //validation was not done yet...
    res.status(418).json({ error: 418, message: 'Developer is a Teapot. They did not validate the Cheese' });
  }
};

const cheeseController = { getAll, getOne, addOne };
export default cheeseController;

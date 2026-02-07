//validate cheese objects
function checkTheCheese(req, res, next) {
  const { name, price } = req.body;
  if (!name || !price) {
    //bad cheese
    res.status(488).json({ error: 488, message: 'Stinky Cheese' });
  } else {
    if (typeof name != 'string' || typeof price != 'number') {
      res.status(488).json({ error: 488, message: 'Stinky Cheese' });
    } else {
      req.isValidated = true;
      next();
    }
  }
}

function isAuth(req, res, next) {
  //check if a user is authorized and authenticated...
  const header = req.header('X-cheese');
  if (!header) {
    res.status(401).json({ error: 401, message: 'Hands off my cheese' });
  } else {
    next();
  }
}

export { checkTheCheese, isAuth };

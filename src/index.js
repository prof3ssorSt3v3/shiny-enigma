import express from 'express';
import cors from 'cors';
import cheeseRouter from './routers/cheeses.js';

const app = express();
app.use(express.json()); //to process incoming JSON body
app.use(cors());

app.use('/api/cheese', cheeseRouter);

app.get('/', (req, res) => {
  res.send('Yes I am awake. Leave me alone.');
});

app.use((req, res) => {
  //handle any unhandled routes...
  res.status(404).send('What the heck were you looking for?');
});

const PORT = process.env.PORT ?? '3456';
app.listen(PORT, (err) => {
  if (err) {
    console.log('My code sucks');
    return;
  }
  console.log('Listening on port', PORT);
});

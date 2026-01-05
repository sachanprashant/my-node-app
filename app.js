require('dotenv').config();

const express = require('express');


const PORT = process.env.PORT || 3000;

const app = express();


app.get('/', (req, res) => {
  res.send('Welcome to Nodejs.Hello from Node.js Express!');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

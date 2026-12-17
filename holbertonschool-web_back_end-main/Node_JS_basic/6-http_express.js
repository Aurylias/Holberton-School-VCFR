const express = require('express');

const app = express();
const PORT = 1245;

// Define routes
app.get('/', (req, res) => {
  res.send('Hello Holberton School!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

module.exports = app;

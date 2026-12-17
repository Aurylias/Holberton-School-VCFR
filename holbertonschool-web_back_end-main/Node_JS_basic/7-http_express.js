const express = require('express');
const fs = require('fs');

async function countStudents(path) {
  let data;
  try {
    data = await fs.promises.readFile(path, 'utf8');
  } catch (err) {
    throw new Error('Cannot load the database');
  }

  const lines = data.split('\n').filter((line) => line.trim() !== '');
  const students = lines.slice(1);
  const output = [`Number of students: ${students.length}`];

  const byField = {};
  for (const line of students) {
    const [firstname, , , field] = line.split(',');
    if (!byField[field]) byField[field] = [];
    byField[field].push(firstname);
  }

  for (const [field, names] of Object.entries(byField)) {
    output.push(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
  }

  return output.join('\n');
}

const app = express();
const PORT = 1245;

// Define routes
app.get('/', (req, res) => {
  res.send('Hello Holberton School!');
});

app.get('/students', async (req, res) => {
  res.type('text/plain');
  const header = 'This is the list of our students';
  try {
    const result = await countStudents(process.argv[2]);
    res.send(`${header}\n${result}`);
  } catch (err) {
    res.send(`${header}\n${err.message}`);
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

module.exports = app;

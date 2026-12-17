const http = require('http');
const fs = require('fs');

const database = process.argv[2];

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

const app = http.createServer(async (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');

  if (req.url === '/') {
    res.end('Hello Holberton School!');
  } else if (req.url === '/students') {
    let body = 'This is the list of our students\n';
    try {
      body += await countStudents(database);
    } catch (err) {
      body += err.message;
    }
    res.end(body);
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
});

app.listen(1245);

module.exports = app;

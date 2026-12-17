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
  console.log(`Number of students: ${students.length}`);

  const byField = {};
  for (const line of students) {
    const [firstname, , , field] = line.split(',');
    if (!byField[field]) byField[field] = [];
    byField[field].push(firstname);
  }

  for (const [field, names] of Object.entries(byField)) {
    console.log(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
  }
}

module.exports = countStudents;

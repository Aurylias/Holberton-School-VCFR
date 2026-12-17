import fs from 'fs';

const readDatabase = (filePath) => new Promise((resolve, reject) => {
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) {
      reject(err);
      return;
    }

    const lines = data
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length === 0) {
      resolve({});
      return;
    }

    const header = lines.shift().split(',');
    const firstnameIdx = header.indexOf('firstname');
    const fieldIdx = header.indexOf('field');

    const fields = {};
    lines.forEach((line) => {
      const values = line.split(',');
      const firstname = values[firstnameIdx];
      const field = values[fieldIdx];
      if (!fields[field]) {
        fields[field] = [];
      }
      fields[field].push(firstname);
    });

    resolve(fields);
  });
});

export default readDatabase;

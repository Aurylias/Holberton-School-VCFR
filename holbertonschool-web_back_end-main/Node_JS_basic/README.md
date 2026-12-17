# Node.js - Basics

From the Node.js console to a small Express server organised in routes and controllers, reading a CSV database of students.

## Learning objectives

- Running JavaScript with Node.js
- Reading `stdin` and `process.argv`
- Reading files synchronously and asynchronously with `fs`
- Creating an HTTP server with `http`, then with Express
- Organising an Express app (routes, controllers, utils)

## Requirements

- Node.js, Express
- Babel, ESLint (Airbnb base config), Mocha / Chai for tests

## Files

| File | Description |
| --- | --- |
| `0-console.js` | Prints a message in the console |
| `1-stdin.js` | Asks for the user name on `stdin` |
| `2-read_file.js` | Counts the students of a CSV file (synchronous) |
| `3-read_file_async.js` | Same, asynchronous with a promise |
| `4-http.js` | HTTP server on port 1245 |
| `5-http.js` | HTTP server with a `/students` route |
| `6-http_express.js` | Express server on port 1245 |
| `7-http_express.js` | Express server with a `/students` route |
| `full_server/` | Express app split into `routes/`, `controllers/` and `utils.js` (`/`, `/students`, `/students/:major`) |
| `database.csv` | Sample student database |
| `package.json`, `babel.config.js`, `.eslintrc.js` | npm scripts (`dev`, `test`, `lint`), Babel and ESLint configuration |

## Usage

```bash
npm install
npm run dev   # full_server on port 1245
curl localhost:1245/students/CS
```

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.

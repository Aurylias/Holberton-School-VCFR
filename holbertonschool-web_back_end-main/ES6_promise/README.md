# ES6 - Promises

Asynchronous JavaScript with promises: creating, chaining, combining and handling errors.

## Learning objectives

- Creating promises with `resolve` / `reject`
- `then`, `catch`, `finally`
- `Promise.all`, `Promise.allSettled`, `Promise.race`
- `try` / `catch` and `throw`

## Requirements

- Node.js, ES6 modules transpiled with Babel
- Linted with ESLint (Airbnb base config)

## Files

| File | Description |
| --- | --- |
| `0-promise.js` | Returns a promise |
| `1-promise.js` | Resolves or rejects depending on a boolean |
| `2-then.js` | Handles a promise with `then` / `catch` / `finally` |
| `3-all.js` | Runs two promises in parallel with `Promise.all` |
| `4-user-promise.js` | Returns a resolved promise with a user |
| `5-photo-reject.js` | Returns a rejected promise |
| `6-final-user.js` | Combines both and reports every result (`Promise.allSettled`) |
| `7-load_balancer.js` | Returns the fastest of two promises (`Promise.race`) |
| `8-try.js` | Throws on division by zero |
| `9-try.js` | Runs a function and records the result or the error in a queue |

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.

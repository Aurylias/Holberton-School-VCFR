# Unit tests in JavaScript

Testing Node.js code with Mocha, Chai and Sinon: assertions, spies, stubs and hooks.

## Learning objectives

- Writing test suites with Mocha (`describe`, `it`)
- Assertions with `assert` and Chai `expect`
- Spies and stubs with Sinon
- Hooks (`beforeEach`, `afterEach`)

## Requirements

- Node.js
- Mocha, Chai, Sinon

## Files

| File | Description |
| --- | --- |
| `0-calcul.js` | Adds two rounded numbers |
| `1-calcul.js` | `SUM`, `SUBTRACT`, `DIVIDE` on rounded numbers |
| `2-calcul_chai.js` | Same function, tested with Chai |
| `utils.js` | `Utils.calculateNumber` |
| `3-payment.js` | `sendPaymentRequestToApi` using `Utils` |
| `4-payment.js` | Same, tested with a stub |
| `5-payment.js` | Same, tested with hooks |
| `*.test.js` | Test file for each module |
| `package.json` | Dependencies and the `npm test` script |

## Usage

```bash
npm install
npm test
```

---

Part of [holbertonschool-web_back_end](../) - Holberton School curriculum.

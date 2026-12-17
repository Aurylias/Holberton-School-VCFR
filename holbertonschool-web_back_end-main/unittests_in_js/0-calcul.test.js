const assert = require('assert');
const calculateNumber = require('./0-calcul');

describe('calculateNumber', function () {
  it('All int, should return 11', function () {
    assert.strictEqual(calculateNumber(5, 6), 11);
  });

  it('Only B is int, should return 10', function () {
    assert.strictEqual(calculateNumber(4.6, 5), 10);
  });

  it('Only A is int, should return 18', function () {
    assert.strictEqual(calculateNumber(10, 7.8), 18);
  });

  it('Both are float, should return 14', function () {
    assert.strictEqual(calculateNumber(7.8, 6.4), 14);
  });

  it('.5 test, should return 11', function () {
    assert.strictEqual(calculateNumber(4.5, 5.5), 11);
  });

  it('Negative, should return -5', function () {
    assert.strictEqual(calculateNumber(-1.6, -2.7), -5);
  });

  it('Negative .5, should return -4', function () {
    assert.strictEqual(calculateNumber(-1.5, -2.6), -4);
  });

  it('Just below .5, should return 6', function () {
    assert.strictEqual(calculateNumber(0.499, 6.499), 6);
  });
})

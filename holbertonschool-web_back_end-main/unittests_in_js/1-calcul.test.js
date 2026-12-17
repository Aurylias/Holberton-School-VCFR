const assert = require('assert');
const calculateNumber = require('./1-calcul');

describe('Test case for calculateNumber', function () {
  describe('SUM case', function () {
    it('All int, should return 9', function () {
      assert.strictEqual(calculateNumber('SUM', 5, 4), 9);
    });

    it('Only A is int, should return 9', function () {
      assert.strictEqual(calculateNumber('SUM', 5, 4.4), 9);
    });

    it('Only B is int, should return 10', function () {
      assert.strictEqual(calculateNumber('SUM', 5.6, 4), 10);
    });

    it('Both are float, should return 10', function () {
      assert.strictEqual(calculateNumber('SUM', 5.6, 4.4), 10);
    });

    it('.5 test, should return 5', function () {
      assert.strictEqual(calculateNumber('SUM', 1.5, 2.5), 5);
    });

    it('Negative, should return -10', function () {
      assert.strictEqual(calculateNumber('SUM', -5.6, -4.4), -10);
    });

    it('Negative .5, should return -3', function () {
      assert.strictEqual(calculateNumber('SUM', -1.5, -2.5), -3);
    });

    it('Just below .5, should return 2', function () {
      assert.strictEqual(calculateNumber('SUM', 0.499, 2.499), 2);
    });
  });

  describe('SUBTRACT case', function () {
    it('All int, should return 1', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', 5, 4), 1);
    });

    it('Only A is int, should return 1', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', 5, 4.4), 1);
    });

    it('Only B is int, should return 2', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', 5.6, 4), 2);
    });

    it('Both are float, should return 2', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', 5.6, 4.4), 2);
    });

    it('.5 test, should return -1', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', 1.5, 2.5), -1);
    });

    it('Negative, should return -2', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', -5.6, -4.4), -2);
    });

    it('Negative .5, should return 1', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', -1.5, -2.5), 1);
    });

    it('Just below .5, should return -2', function () {
      assert.strictEqual(calculateNumber('SUBTRACT', 0.499, 2.499), -2);
    });
  });

  describe('DIVIDE case', function () {
    it('All int, should return 1.25', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 5, 4), 1.25);
    });

    it('Only A is int, should return 1.25', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 5, 4.4), 1.25);
    });

    it('Only B is int, should return 1.5', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 5.6, 4), 1.5);
    });

    it('Both are float, should return 1.5', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 5.6, 4.4), 1.5);
    });

    it('.5 test, should return 0.6666666666666666', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 1.5, 2.5), 0.6666666666666666);
    });

    it('Negative, should return 1.5', function () {
      assert.strictEqual(calculateNumber('DIVIDE', -5.6, -4.4), 1.5);
    });

    it('Negative .5, should return 0.5', function () {
      assert.strictEqual(calculateNumber('DIVIDE', -1.5, -2.5), 0.5);
    });

    it('Just below .5, should return 0', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 0.499, 2.499), 0);
    });

    it('Just below .5, should return Error', function () {
      assert.strictEqual(calculateNumber('DIVIDE', 5.6, 0), 'Error');
    });
  })
});

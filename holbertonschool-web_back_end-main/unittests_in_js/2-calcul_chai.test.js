const expect = require('chai').expect;
const calculateNumber = require('./2-calcul_chai');

describe('Test case for calculateNumber', () => {
  describe('SUM case', () => {
    
    it('All int, should return 9', () => {
      expect(calculateNumber('SUM', 5, 4)).to.equal(9);
    });

    it('Only A is int, should return 9', () => {
      expect(calculateNumber('SUM', 5, 4.4)).to.equal(9);
    });

    it('Only B is int, should return 10', () => {
      expect(calculateNumber('SUM', 5.6, 4)).to.equal(10);
    });

    it('Both are float, should return 10', () => {
      expect(calculateNumber('SUM', 5.6, 4.4)).to.equal(10);
    });

    it('.5 test, should return 5', () => {
      expect(calculateNumber('SUM', 1.5, 2.5)).to.equal(5);
    });

    it('Negative, should return -10', () => {
      expect(calculateNumber('SUM', -5.6, -4.4)).to.equal(-10);
    });

    it('Negative .5, should return -3', () => {
      expect(calculateNumber('SUM', -1.5, -2.5)).to.equal(-3);
    });

    it('Just below .5, should return 2', () => {
      expect(calculateNumber('SUM', 0.499, 2.499)).to.equal(2);
    });
  });

  describe('SUBTRACT case', () => {
    it('All int, should return 1', () => {
      expect(calculateNumber('SUBTRACT', 5, 4)).to.equal(1);
    });

    it('Only A is int, should return 1', () => {
      expect(calculateNumber('SUBTRACT', 5, 4.4)).to.equal(1);
    });

    it('Only B is int, should return 2', () => {
      expect(calculateNumber('SUBTRACT', 5.6, 4)).to.equal(2);
    });

    it('Both are float, should return 2', () => {
      expect(calculateNumber('SUBTRACT', 5.6, 4.4)).to.equal(2);
    });

    it('.5 test, should return -1', () => {
      expect(calculateNumber('SUBTRACT', 1.5, 2.5)).to.equal(-1);
    });

    it('Negative, should return -2', () => {
      expect(calculateNumber('SUBTRACT', -5.6, -4.4)).to.equal(-2);
    });

    it('Negative .5, should return 1', () => {
      expect(calculateNumber('SUBTRACT', -1.5, -2.5)).to.equal(1);
    });

    it('Just below .5, should return -2', () => {
      expect(calculateNumber('SUBTRACT', 0.499, 2.499)).to.equal(-2);
    });
  });

  describe('DIVIDE case', () => {
    it('All int, should return 1.25', () => {
      expect(calculateNumber('DIVIDE', 5, 4)).to.equal(1.25);
    });

    it('Only A is int, should return 1.25', () => {
      expect(calculateNumber('DIVIDE', 5, 4.4)).to.equal(1.25);
    });

    it('Only B is int, should return 1.5', () => {
      expect(calculateNumber('DIVIDE', 5.6, 4)).to.equal(1.5);
    });

    it('Both are float, should return 1.5', () => {
      expect(calculateNumber('DIVIDE', 5.6, 4.4)).to.equal(1.5);
    });

    it('.5 test, should return 0.6666666666666666', () => {
      expect(calculateNumber('DIVIDE', 1.5, 2.5)).to.equal(0.6666666666666666);
    });

    it('Negative, should return 1.5', () => {
      expect(calculateNumber('DIVIDE', -5.6, -4.4)).to.equal(1.5);
    });

    it('Negative .5, should return 0.5', () => {
      expect(calculateNumber('DIVIDE', -1.5, -2.5)).to.equal(0.5);
    });

    it('Just below .5, should return 0', () => {
      expect(calculateNumber('DIVIDE', 0.499, 2.499)).to.equal(0);
    });

    it('Just below .5, should return Error', () => {
      expect(calculateNumber('DIVIDE', 5.6, 0)).to.equal('Error');
    });
  })
});

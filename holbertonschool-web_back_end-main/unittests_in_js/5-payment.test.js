const sinon = require('sinon');
const { expect } = require('chai');
const sendPaymentRequestToApi = require('./5-payment.js');

describe('Testing sendPaymentRequestToApi', () => {
  let spy;
  beforeEach(function () {
    spy = sinon.spy(console, 'log');
  });

  afterEach(function () {
    spy.restore();
  });

  it('spy log with sendPaymentRequestToApi(100, 20)', () => {
    sendPaymentRequestToApi(100, 20);
    spy.calledOnceWithExactly('The total is: 120')
  });

  it('spy log with sendPaymentRequestToApi(10, 10)', () => {
    sendPaymentRequestToApi(10, 10);
    spy.calledOnceWithExactly('The total is: 120')
  });
});

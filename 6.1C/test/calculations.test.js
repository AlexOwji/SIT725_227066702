const { expect } = require('chai');
const calculateTotal = require('../calculations');

describe('Calculation Function Tests', function () {

    it('should calculate the correct total price', function () {
        expect(calculateTotal(20, 3)).to.equal(60);
    });

    it('should return zero when quantity is zero', function () {
        expect(calculateTotal(20, 0)).to.equal(0);
    });

    it('should reject a negative price', function () {
        expect(() => calculateTotal(-10, 2)).to.throw('Invalid price or quantity');
    });

    it('should reject a negative quantity', function () {
        expect(() => calculateTotal(20, -2)).to.throw('Invalid price or quantity');
    });

});

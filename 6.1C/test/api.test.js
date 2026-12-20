const { expect } = require('chai');
const request = require('supertest');
const app = require('../app');

describe('Book REST API Tests', function () {

    it('should return an existing book', async function () {
        const response = await request(app).get('/api/books/1');

        expect(response.status).to.equal(200);
        expect(response.body.title).to.equal('JavaScript Basics');
    });

    it('should return 404 for a book that does not exist', async function () {
        const response = await request(app).get('/api/books/999');

        expect(response.status).to.equal(404);
        expect(response.body.message).to.equal('Book not found');
    });

});

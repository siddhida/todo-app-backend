const request = require('supertest');
const app = require('../src/server');

describe('Task API', () => {
    it('should create a new task', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn Unit Testing' });
        expect(res.statusCode).toEqual(200);
        expect(res.body.title).toBe('Learn Unit Testing');
    });
});

const request = require('supertest');
const vercelHandler = require('../../api/[...path]');
const { app } = require('../../index');

app.get('/api/entrypoint-query-test', (req, res) => res.json(req.query));

describe('vercel api handler', () => {
    it('forwards API requests to the Express app', async () => {
        const response = await request(vercelHandler).get('/api/health');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status');
        expect(response.body).toHaveProperty('timestamp');
    });

    it('normalizes Vercel dynamic route params before forwarding', async () => {
        const response = await request(vercelHandler).get('/api/[...path]?path=health');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status');
    });

    it('removes both routing parameters and preserves actual filters, including unknown ones', async () => {
        const response = await request(vercelHandler)
            .get('/api/[...path]')
            .query({ path: 'entrypoint-query-test', '...path': '[...path]', timezone: 'America/Sao_Paulo', unexpected: 'value' });

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ timezone: 'America/Sao_Paulo', unexpected: 'value' });
    });
});

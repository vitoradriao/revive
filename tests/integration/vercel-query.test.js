const request = require('supertest');
const jwt = require('jsonwebtoken');
const supabase = require('@supabase/supabase-js');
const { fakeSupabase } = require('../helpers/session-database.cjs');
const { weeklyReadQuery } = require('../helpers/weekly-database.cjs');

const owner = '00000000-0000-4000-8000-000000000001';
const habit = '10000000-0000-4000-8000-000000000001';
let handler, originalCreateClient;

beforeAll(() => {
    const database = fakeSupabase({ usuarios: [{ id: owner }], app_sessions: [{ id: owner, usuario_id: owner, revoked_at: null, expires_at: '2099-01-01' }], vicios: [{ id: habit, usuario_id: owner, ativo: true }] });
    const from = database.client.from;
    database.client.from = name => ['registros_diarios', 'eventos_vontade', 'historico_recaidas'].includes(name)
        ? weeklyReadQuery(() => [], () => database.tables.vicios) : from(name);
    database.client.rpc = async name => name === 'list_urge_events' ? { data: [{ habit_found: true }], error: null } : { data: null, error: new Error('unexpected RPC') };
    originalCreateClient = supabase.createClient;
    supabase.createClient = () => database.client;
    delete require.cache[require.resolve('../../index')];
    delete require.cache[require.resolve('../../api/[...path]')];
    handler = require('../../api/[...path]');
});

afterAll(() => {
    supabase.createClient = originalCreateClient;
    delete require.cache[require.resolve('../../index')];
    delete require.cache[require.resolve('../../api/[...path]')];
});

const vercel = (req, res) => {
    const query = Object.fromEntries(new URL(req.url, 'http://localhost').searchParams);
    Object.defineProperty(req, 'query', { configurable: true, enumerable: true, get() {
        Object.defineProperty(req, 'query', { configurable: true, enumerable: true, writable: true, value: query });
        return query;
    } });
    return handler(req, res);
};

const token = () => jwt.sign({ id: owner, sid: owner, token_type: 'access' }, process.env.JWT_SECRET);

describe('Vercel query property', () => {
    it.each([
        ['vontades', { vicio_id: habit, inicio: '2026-10-19', fim: '2026-10-25', timezone: 'UTC' }],
        ['weekly-summary', { vicio_id: habit, semana: '2026-10-19', timezone: 'UTC' }],
    ])('removes routing keys for %s and still rejects unknown filters', async (route, filters) => {
        const read = extra => request(vercel).get('/api/[...path]')
            .query({ path: `v2/${route}`, '...path': '[...path]', ...filters, ...extra })
            .set('Authorization', `Bearer ${token()}`);
        const valid = await read();
        expect(valid.status).toBe(200);
        const invalid = await read({ intruso: '1' });
        expect(invalid.status).toBe(422);
        if (route === 'vontades') expect(invalid.body.campos.filtros).toBe('Remova filtros desconhecidos.');
    });

    it('keeps the original route when path is absent', async () => {
        const response = await request(vercel).get('/api/v2/vontades')
            .query({ '...path': '[...path]', vicio_id: habit, inicio: '2026-10-19', fim: '2026-10-25', timezone: 'UTC' })
            .set('Authorization', `Bearer ${token()}`);
        expect(response.status).toBe(200);
    });
});

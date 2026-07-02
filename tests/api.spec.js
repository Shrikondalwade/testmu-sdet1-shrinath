const { test, expect } =require('@playwright/test');

const BASE_URL = process.env.API_BASE_URL;

test.describe('REST API Regression Suite', () => {

    let createdPostId;

    test('GET - Fetch Posts', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/posts`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(Array.isArray(body)).toBeTruthy();

        expect(body.length).toBeGreaterThan(0);

    });

    test('GET - Invalid Endpoint', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/invalidEndpoint`);

        expect(response.status()).toBe(404);

    });

    test('POST - Create Post', async ({ request }) => {

        const payload = {

            title: "TestMu AI",

            body: "Generated from Playwright",

            userId: 1

        };

        const response = await request.post(`${BASE_URL}/posts`, {

            data: payload

        });

        expect(response.status()).toBe(201);

        const body = await response.json();

        createdPostId = body.id;

        expect(body.title).toBe(payload.title);

        expect(body.userId).toBe(payload.userId);

    });

    test('PUT - Update Post', async ({ request }) => {

        const response = await request.put(`${BASE_URL}/posts/1`, {

            data: {

                id: 1,

                title: "Updated Title",

                body: "Updated Body",

                userId: 1

            }

        });

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.title).toBe("Updated Title");

    });

    test('DELETE - Delete Post', async ({ request }) => {

        const response = await request.delete(`${BASE_URL}/posts/1`);

        expect(response.status()).toBe(200);

    });

    test('Schema Validation', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/posts/1`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toHaveProperty("userId");

        expect(body).toHaveProperty("id");

        expect(body).toHaveProperty("title");

        expect(body).toHaveProperty("body");

    });

});
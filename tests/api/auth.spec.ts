import { test, expect } from '@playwright/test';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Routes } from '../../api/endpoints/routes';
import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
dotenv.config({ override: true });

test.describe('Authentication API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const VALID_USERNAME = process.env.USERNAME || 'mor_2314';
    const VALID_PASSWORD = process.env.PASSWORD || '83r5^_';

    // ---------------------------------------------------------
    // POST - Successful Login
    // ---------------------------------------------------------

    test('POST - Successful Login @master @sanity @api',
    async ({ request }, testInfo) => {

        const envPath = path.resolve(
            path.dirname(testInfo.config.configFile),
            '.env'
        );

        const env = dotenv.parse(fs.readFileSync(envPath));

        const username = env.USERNAME;
        const password = env.PASSWORD;
        const baseUrl = env.API_BASE_URL;

        if (!username || !password || !baseUrl) {
            throw new Error('API configuration is missing');
        }

        console.log('Environment file:', envPath);
        console.log('Username:', username);

        const response = await request.post(
            `${baseUrl}${Routes.AUTH_LOGIN}`,
            {
                data: { username, password }
            }
        );

        console.log('Response Status:', response.status());

        expect(response.status(),
            'Login API should return 201'
        ).toBe(201);

        const responseBody = await response.json();

        expect(responseBody.token).toEqual(expect.any(String));
        expect(responseBody.token.length).toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // POST - Invalid Login
    // ---------------------------------------------------------

    test('POST - Invalid Login @master @regression @api', async ({ request }) => {

        const invalidCredentials = RandomDataUtil.generateInvalidLoginPayload();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: invalidCredentials
        });

        expect(response.status()).toBe(401);

        const responseBody = await response.text();

        expect(responseBody).toContain('username or password is incorrect');
    });
});
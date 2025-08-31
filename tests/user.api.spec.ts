import { test, expect } from '@playwright/test';
// Imports Playwright's test and assertion functions.

import { registerRandomUser } from '../shared/apiUtils';
// Imports a helper function to register a random user.

test.describe('User API Tests', () => {
    // Groups all user-related API tests together.

    const apiBaseUrl = 'http://localhost:3000/api/users';
    // Sets the base URL for user API endpoints.

    test('POST - Should register a new user', async ({ request }) => {
        // Defines a test for registering a new user.

        const { response, newUser } = await registerRandomUser(request, apiBaseUrl);
        // Calls the helper to register a user and gets the response and user data.

        console.info("Status Code:", response.status());
        // Prints the response status code to the console.

        console.info("Response Body:", await response.json());
        // Prints the response data to the console.

        console.info("New User Email:", newUser.email);
        // Prints the email of the newly registered user.

        expect(response.status()).toBe(201);
        // Asserts that the response status code is 201 (Created).

        expect(response.ok()).toBeTruthy();
        // Asserts that the response status is in the 2xx range.

        expect(response.body()).toBeDefined();
        // Checks that the response has a body (not recommended in Playwright, use await response.json()).

        expect(response.body()).not.toHaveProperty('error');
        // Checks that the response body does not contain an 'error' property.
    });

    test('GET - Should fetch user by ID', async ({ request }) => {
        // Defines a test for fetching a user by ID.

        const userId = 1;
        // Sets the user ID to fetch.

        const response = await request.get(`${apiBaseUrl}/${userId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.USER_DEMO_TOKEN}`
            }
        });
        // Sends a GET request to fetch the user, with headers for content type and authorization.

        console.info("Status Code:", response.status());
        // Prints the response status code to the console.

        console.info("Response Body:", await response.json());
        // Prints the response data to the console.

        expect(response.status()).toBe(200);
        // Asserts that the response status code is 200 (OK).

        expect(response.ok()).toBeTruthy();
        // Asserts that the response status is in the 2xx range.

        expect(response.body()).toBeDefined();
        // Checks that the response has a body (not recommended in Playwright, use await response.json()).
    });
});

// Common errors you might encounter:
// - Server not running: connection error.
// - Wrong endpoint URL: 404 error.
// - Unexpected JSON: property check fails.
// - Wrong status code: status check fails.
// - Wrong property name: server may reject the request.

// Tip:
// Always check your server logs and console output for debugging!
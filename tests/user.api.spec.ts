import { test, request, expect } from '@playwright/test';
// Imports Playwright's testing functions for API testing.

test.describe('User API Tests', () => {
    // Groups related API tests together.

    const apiBaseUrl = 'http://localhost:3000/api/users';
    // Sets the base URL for user API endpoints.

    test('POST - Should register a new user', async ({ request }) => {
        // Defines a test for registering a new user.
        const randomEmail = 'testuser' + Math.floor(Math.random() * 10000) + Date.now() + '@email.com';
        const newUser = {
            name: 'mariannetest ',
            email: randomEmail,
            password: process.env.SAUCE_PASSWORD
        };
        // Creates a new user object to send in the request.

        const response = await request.post(`${apiBaseUrl}/register`, {
            data: newUser,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        // Sends a POST request to the registration endpoint with user data.

        console.info("Status Code:", response.status());
        // Logs the response status code for debugging.

        console.info("Response Body:", await response.json());
        // Logs the response data for debugging.

        expect(response.status()).toBe(201);
        // Checks that the response status code is 201 (Created).

        expect(response.ok()).toBeTruthy();
        // Validates that the response is OK (status code 2xx).

        expect(response.body()).toBeDefined();
        // Validates that the response is OK and has a body.

        expect(response.body()).not.toHaveProperty('error');
        // Checks that the response body does not have an 'error' property.

    });
    // GET User ID
    test('GET - Should fetch user by ID', async ({ request }) => {
        // Defines a test that only runs this GET user by ID test.

        const userId = 1;
        // Sets the user ID to fetch (can be any value, here it's 1).

        const response = await request.get(`${apiBaseUrl}/${userId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.USERO_DEMO_TOKEN}`
            }
        });
        // Sends a GET request to http://localhost:3000/api/users/1 with headers.
        // 'Content-Type' is set to 'application/json'.
        // 'Authorization' uses a token from environment variables (if needed).

        console.info("Status Code:", response.status());
        // Logs the HTTP status code of the response to the console.

        console.info("Response Body:", await response.json());

        expect(response.status()).toBe(200);
        // Asserts that the response status code is 200 (OK).

        expect(response.ok()).toBeTruthy();
        // Validates that the response is OK (status code 2xx).

        expect(response.body()).toBeDefined();
        // Validates that the response has a body.

    });
});
// Common errors you might encounter:

// If the server is not running, you’ll get a connection error.
// If the endpoint URL is wrong, you’ll get a 404 error.
// If the server doesn’t return the expected JSON, the property check will fail.
// If the server returns a different status code, the status check will fail.
// If you use the wrong property name (e.g., name instead of username), the server may not accept the request.
// Tip:
// Always check your server logs and the console output for clues if something fails!                                         
import { test, request, expect } from '@playwright/test';
// Imports Playwright's testing functions for API testing.

test.describe('User API Tests', () => {
    // Groups related API tests together.

    const apiBaseUrl = 'http://localhost:3000/api/users/';
    // Sets the base URL for user API endpoints.

    test('POST - Should register a new user', async ({ request }) => {
        // Defines a test for registering a new user.

        const newUser = {
            name: 'mariannetest ',
            email: 'test@example.com',
            password: 'password123'
        };
        // Creates a new user object to send in the request.

        const response = await request.post(`${apiBaseUrl}register`, {
            data: newUser,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        // Sends a POST request to the registration endpoint with user data.

        console.log("Status Code:", response.status());
        // Logs the HTTP status code (like 201 for success) to help you debug if something goes wrong.

        // Get the response data
        const data = await response.json();

        console.log("Response Body:", data);
        // Logs the actual response data from the server, so you can see what the API returned.

        expect(response.status()).toBe(201);
        // Checks that the server responded with status 201 (Created), which means the user was registered successfully.

        expect(response.ok()).toBeTruthy();
        // Checks that the response is "OK" (status code is in the 200–299 range). This is a quick way to confirm the request succeeded.

        expect(response.body()).toBeDefined();
        // Checks that the response has a body (some data was returned). However, in Playwright, it's better to use `await response.json()` to get the actual data.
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
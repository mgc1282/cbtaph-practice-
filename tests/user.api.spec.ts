import {test, request, expect} from '@playwright/test';
// Imports Playwright's testing functions for API testing.

test.describe('User API Tests', () => {
    // Groups related API tests together.

    const apiBaseUrl = 'http://localhost:3000/api/users/';
    // Sets the base URL for user API endpoints.

    test ('POST - Should register a new user', async ( {request} ) => {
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

        console.log ("Status:", response.status());
        // Logs the response status code for debugging.

        const data = await response.json();
        // Parses the response body as JSON.

        console.log ("Response:", data);
        // Logs the response data for debugging.

        expect(data).toHaveProperty('message', 'User registered');
        // Checks that the response JSON has a 'message' property with the expected value.

        expect(response.status()).toBe(201);
        // Checks that the response status code is 201 (Created).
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
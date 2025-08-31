export async function registerRandomUser(request, apiBaseUrl) {    /// Defines an async function you can use in your tests.
    const randomEmail = 'testuser' + Math.floor(Math.random() * 10000) + Date.now() + '@email.com';
    // Creates a unique email address for each test run to avoid conflicts.

    const newUser = {
        name: 'mariannetest',
        email: randomEmail,
        password: process.env.SAUCE_PASSWORD
    };
   // Builds a user object with a name, random email, and password from environment variables.

    const response = await request.post(`${apiBaseUrl}/register`, {
        data: newUser,
        headers: {
            'Content-Type': 'application/json'
        }
    });
     // Sends a POST request to the registration endpoint with the user data.

    return { response, newUser };     // Returns both the response from the server and the user data for use in your test.
}
/*
**  This function helps automate user registration in your API tests.
It generates a random user and sends a registration request, making your tests dynamic and avoiding duplicate users.

Common errors:
- process.env.SAUCE_PASSWORD is undefined:
  Make sure you set this environment variable in your .env file or your system.
- API endpoint typo or mismatch:
  If ${apiBaseUrl}/register is incorrect, you’ll get a 404 error.
- Server not running:
  If your backend isn’t running, the request will fail.
- Missing required fields:
  If your API expects more fields, registration may fail.
*/

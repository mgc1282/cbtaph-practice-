const express = require('express');  
// Imports the Express library so you can create a web server.

const app = express();  
// Creates an Express application (your server).

app.use(express.json());  
// Allows your server to read JSON data sent in requests (like from your test).

app.get('/api/users/:id', (req, res) => {  
// Sets up a GET endpoint at /api/users/id for fetching user by ID.

  const user = {
    id: req.params.id,
    name: 'Sample User',
    email: 'sample@example.com',
  }
  // Creates a user object from the request data. (You could save this to a database.)

  res.status(200).json({ user });
  });
  // Sends a response with status 200 and the user info.

app.listen(3000, () => {  
// Starts the server and listens for requests on port 3000.

  console.log('Server running on http://localhost:3000');
  // Prints a message to the console when the server starts.
});

// Common errors:
// If you use a different URL in your test, you’ll get a 404 error.
// If you forget to send a response, the request will hang.
// "Port 3000 already in use" means another app is running on that port.
// If you forget to run this file, your API won’t be available.
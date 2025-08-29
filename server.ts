const express = require('express');  
// Imports the Express library so you can create a web server.

const app = express();  
// Creates an Express application (your server).

app.use(express.json());  
// Allows your server to read JSON data sent in requests (like from your test).

app.post('/api/users/register', (req, res) => {  
// Sets up a POST endpoint at /api/users/register for user registration.

  const user = {
    id: 1,  
    name: req.body.name,
    email: req.body.email,
  }
  // Creates a user object from the request data. (You could save this to a database.)

  res.status(201).json({ 
    message: 'User registered', 
    user: user 
  });
  // Sends a response with status 201 and a message. (Currently, it does NOT send back the user info.)
});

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
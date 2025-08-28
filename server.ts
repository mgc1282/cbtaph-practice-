const express = require('express');  // This imports the Express library.  Common error: "Cannot find module 'express'" means you need to run npm install express.

// This creates an Express application.
const app = express();

// This lets your server understand JSON data sent in requests. Common error: If you forget this, req.body will be undefined for JSON requests.
app.use(express.json());

// Example user registration endpoint
app.post('/api/users/register', (req, res) => {    //This sets up a POST endpoint for user registration.
  // You can add logic to save the user here
  res.status(201).json({ message: 'User registered successfully!' });
});

app.listen(3000, () => {       //This starts the server on port 3000.
  console.log('Server running on http://localhost:3000');
});

// Common errors:
// If you use a different URL in your test, you’ll get a 404 error.
// If you forget to send a response, the request will hang.
// "Port 3000 already in use" means another app is running on that port.
// If you forget to run this file, your API won’t be available.
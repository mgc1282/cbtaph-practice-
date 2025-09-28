const express = require('express');

const app = express();

app.use(express.json());

app.post('/api/users/register', (req, res) => {
  const user = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    // Don't include the password in the response
  };

  res.status(201).json({ user });
});

app.get('/api/users/:id', (req, res) => {
  // Example user data; replace with real data lookup if needed
  const user = {
    id: req.params.id,
    name: "mariannetest",
    email: "mariannetest@example.com"
  };
  res.status(200).json({ user: user });
});

app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});
// Health check endpoint

app.listen(3000, () => {
  // Starts the server and listens for requests on port 3000.

  console.log('Server running on http://localhost:3000');
  // Prints a message to the console when the server starts.

});
module.exports = app;

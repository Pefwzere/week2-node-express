const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies.
app.use(express.json());

// Bonus: log every incoming request.
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// GET / - return the API welcome message, or the HTML homepage in a browser.
app.get('/', (req, res) => {
  const accept = req.get('accept') || '';

  if (accept.includes('text/html')) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }

  return res.send('My Week 2 API!');
});

// Serve other static files from the project folder.
app.use(express.static(__dirname));

// POST /user - accept a name and email, then greet the user.
app.post('/user', (req, res) => {
  const { name, email } = req.body || {};

  if (typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim()) {
    return res.status(400).json({
      error: 'Missing required data. Please provide both name and email.'
    });
  }

  return res.status(200).json({ message: `Hello, ${name.trim()}!` });
});

// GET /user/:id - return a simple profile response for the supplied ID.
app.get('/user/:id', (req, res) => {
  return res.status(200).json({ message: `User ${req.params.id} profile` });
});

// Handle malformed JSON with a clear 400 response.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON in request body.' });
  }
  return next(err);
});

// General error handler.
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  return res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.send('Node.js App is running! && this is my first nodejs');
});

// Example API route
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from Node.js API!" });
});

// POST example
app.post('/api/data', (req, res) => {
  const data = req.body;
  res.json({ received: data });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


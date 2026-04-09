const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/status', (req, res) => {
  res.status(200).json({ status: 'running' });
});

// Avoid listening when required for tests
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;

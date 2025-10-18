// relay-server.js
// Simple Express relay to forward feedback form data to n8n webhook
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = 3001; // You can change this if needed

// Your n8n webhook URL
const N8N_WEBHOOK_URL = 'https://ishaan07.app.n8n.cloud/webhook-test/f44139d5-9eb8-43ee-959a-6a852b505bc6';

app.use(cors()); // Allow all origins for local dev
app.use(express.json());

app.post('/api/feedback', async (req, res) => {
  try {
    // Forward the JSON body to n8n webhook
    const n8nRes = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const n8nText = await n8nRes.text();
    res.status(n8nRes.status).send(n8nText);
  } catch (err) {
    console.error('Relay error:', err);
    res.status(500).json({ error: 'Relay server error', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Relay server running on http://localhost:${PORT}`);
});

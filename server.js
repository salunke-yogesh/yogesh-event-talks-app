const express = require('express');
const path = require('path');
const cors = require('cors');
const talks = require('./talks');

const app = express();
const port = 3000;

app.use(cors()); // Enable CORS for all routes

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for talks
app.get('/api/talks', (req, res) => {
    res.json(talks);
});

// Serve the index.html file for any other requests (SPA fallback)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

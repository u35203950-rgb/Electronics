const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// API route to get data backup if needed
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'Hashir Electronics Store & Editor', timestamp: new Date() });
});

// Serve frontend for all standard routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(` Hashir Electronics Web Application is running!`);
    console.log(` Access store & editor at: http://localhost:${PORT}`);
    console.log(`====================================================`);
});

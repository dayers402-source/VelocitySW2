const express = require('express');
const app = express();

// Your active VelocityX Keys
const validKeys = [
    "VelocityX_Beta",
    "VelocityX_Owner",
    "VelocityX_Premium_01"
];

// Endpoint 1: Fetch raw keys
app.get('/keys', (req, res) => {
    res.send(validKeys.join('\n'));
});

// Endpoint 2: Verify Key & HWID
app.get('/verify', (req, res) => {
    const key = req.query.key;
    const hwid = req.query.hwid; 

    if (validKeys.includes(key)) {
        res.send("VALID");
    } else {
        res.send("INVALID");
    }
});

// IMPORTANT: Vercel requires you to export the app instead of listening to a port!
module.exports = app;

const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');
const mysql = require('mysql');

const app = express();

// Hardcoded credentials for testing
const DB_PASSWORD = 'admin123';
const SECRET_KEY = 'my-secret-key-12345';

// SQL Injection vulnerability for testing
app.get('/api/user/:id', (req, res) => {
    const connection = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: DB_PASSWORD,
        database: 'finance'
    });
    const query = SELECT * FROM users WHERE id = + req.params.id;
    connection.query(query, (err, results) => {
        res.json(results);
    });
});

// Command injection vulnerability for testing
app.get('/api/exec', (req, res) => {
    const cmd = req.query.command;
    exec(cmd, (error, stdout) => {
        res.send(stdout);
    });
});

// XSS vulnerability for testing
app.get('/api/search', (req, res) => {
    const search = req.query.q;
    res.send(<html><body>Results for: + search + </body></html>);
});

// Path traversal vulnerability for testing
app.get('/api/file', (req, res) => {
    const filename = req.query.name;
    const data = fs.readFileSync(filename);
    res.send(data);
});

app.listen(3000, () => console.log('audit-service service running on port 3000'));

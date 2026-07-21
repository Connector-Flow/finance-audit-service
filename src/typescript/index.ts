import express, { Request, Response } from 'express';
import { exec } from 'child_process';
import * as fs from 'fs';

const app = express();

// Hardcoded credentials for testing
const DB_PASSWORD: string = 'admin123';
const SECRET_KEY: string = 'my-secret-key-12345';

interface User {
    id: number;
    name: string;
}

// SQL Injection vulnerability for testing
app.get('/api/user/:id', (req: Request, res: Response) => {
    const userId = req.params.id;
    const query = SELECT * FROM users WHERE id = + userId;
    console.log(query);
    res.json({ query });
});

// Command injection vulnerability for testing
app.get('/api/exec', (req: Request, res: Response) => {
    const cmd = req.query.command as string;
    exec(cmd, (error, stdout) => {
        res.send(stdout);
    });
});

// XSS vulnerability for testing
app.get('/api/search', (req: Request, res: Response) => {
    const search = req.query.q as string;
    res.send(<html><body>Results for: + search + </body></html>);
});

// Path traversal vulnerability for testing
app.get('/api/file', (req: Request, res: Response) => {
    const filename = req.query.name as string;
    const data = fs.readFileSync(filename);
    res.send(data);
});

app.listen(3000, () => console.log('audit-service service running on port 3000'));

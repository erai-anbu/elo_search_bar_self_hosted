// CORE MODULES: File System (fs), HTTP Server (http), Events (events), OS/Process
const fs = require('fs');
const http = require('http');
const EventEmitter = require('events');
const process = require('process');

// EXTERNAL MODULE: Express (The standard web framework)
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;
const LOG_FILE = 'log.txt';

const { GoogleGenerativeAI } = require("@google/generative-ai");

// --- 1. EVENT EMITTER: The core of Node's asynchronous nature ---
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();

// Register an event listener
myEmitter.on('serverStarted', () => {
    console.log(`[EVENT] Server has started and is listening on port ${PORT}.`);
    // --- 2. FILE SYSTEM (FS): Writing to the local file system ---
    fs.appendFile(LOG_FILE, `Server started at ${new Date().toISOString()}\n`, (err) => {
        if (err) console.error('Error writing to log file:', err);
    });
});
// Register an event listener for custom logging
myEmitter.on('logRequest', (method, url) => {
    console.log(`[EVENT] Request received: ${method} ${url}`);
});


// --- 3. EXPRESS ROUTING & MIDDLEWARE: Handling HTTP requests ---
app.use(cors());

// Middleware: Logs every request before it hits a route
app.use((req, res, next) => {
    myEmitter.emit('logRequest', req.method, req.url);
    next(); // Pass control to the next handler
});

// A simple GET route for file access demonstration
app.get('/readfile', (req, res) => {
    // --- 4. ASYNCHRONOUS I/O: Reading the log file ---
    fs.readFile(LOG_FILE, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading log file.');
        }
        res.type('text/plain').send(`Contents of ${LOG_FILE}:\n\n${data}`);
    });
});

// A simple GET route for process/OS information
app.get('/system-info', (req, res) => {
    res.json({
        platform: process.platform,
        nodeVersion: process.version,
        uptimeSeconds: process.uptime(),
        memoryUsage: process.memoryUsage(),
        environment: process.env.NODE_ENV || 'development'
    });
});

app.get('/gemini', async (req, res) => {
    try {
        const { prompt } = req.query;
        if (!prompt) {
            return res.status(400).send('Please provide a prompt in the query string, e.g., /gemini?prompt=your_question');
        }

        // For security, API key should be stored in an environment variable
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-pro-latest" });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        res.send(text);
    } catch (error) {
        console.error(error);
        res.status(500).send('An error occurred while communicating with the Gemini API.');
    }
});

// Default route
app.get('/', (req, res) => {
    res.send('hi newWelcome to the comprehensive Node.js server! Try /readfile or /system-info.');
});


// --- 5. HTTP SERVER STARTUP ---
app.listen(PORT, () => {
    // Emit the custom event when the server is ready
    myEmitter.emit('serverStarted');
});

// --- 6. PROCESS HANDLING: Clean shutdown and error logging ---
process.on('SIGINT', () => {
    console.log('\n[PROCESS] Server shutting down gracefully...');
    fs.appendFileSync(LOG_FILE, `Server shut down at ${new Date().toISOString()}\n`);
    process.exit(0);
});
// Note: 'uncaughtException' should be used carefully, generally for logging and cleanup
process.on('uncaughtException', (err) => {
    console.error(`\n[PROCESS] Uncaught Exception! Logging error and exiting.`);
    fs.appendFileSync(LOG_FILE, `FATAL ERROR: ${err.message}\n`);
    process.exit(1); // Exit is necessary after uncaughtException
});
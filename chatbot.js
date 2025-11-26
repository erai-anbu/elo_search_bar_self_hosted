const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON body requests
app.use(express.json()); 

// Simple pattern matching (same function as above)
function getBotResponse(input) {
    const lowerInput = input.toLowerCase().trim();
    // ... (Use the same logic from Method 1 or more complex logic)
    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        return "Hello! How can I assist you today?";
    } else if (lowerInput.includes('order')) {
        return "I can help with orders. Please provide your order number.";
    } else {
        return "I'm sorry, I don't understand that command.";
    }
}

// POST endpoint to handle chat messages
app.post('/api/chat', (req, res) => {
    // Expecting JSON body: { "message": "user input here" }
    const userInput = req.body.message;

    if (!userInput) {
        return res.status(400).json({ error: "No message provided." });
    }

    const botReply = getBotResponse(userInput);

    res.json({
        userInput: userInput,
        botReply: botReply,
        timestamp: new Date().toISOString()
    });
});





app.get('/', (req, res) => {
    // Expecting JSON body: { "message": "user input here" }
    //const userInput = req.body.message;
 res.send('welcome to sunday samayal chat');
  
});




// Start the server
app.listen(PORT, () => {
    console.log(`🤖 Chatbot API running at http://localhost:${PORT}`);
    console.log('Send a POST request to /api/chat with a JSON body: {"message": "hello"}');
});
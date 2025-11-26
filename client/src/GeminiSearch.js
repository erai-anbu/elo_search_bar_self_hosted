import React, { useState } from 'react';
import curious from './curious.jpg'
import Map from './Map';

const GeminiSearch = () => {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!prompt) {
            setResult('Please enter a prompt.');
            return;
        }
        setLoading(true);
        setResult('');
        try {
            const response = await fetch(`http://localhost:3000/gemini?prompt=${encodeURIComponent(prompt)}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const text = await response.text();
            setResult(text);
        } catch (error) {
            console.error("Failed to fetch from Gemini API:", error);
            setResult(`An error occurred: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>ELO Search</h1>
            <img src={curious} alt="curious" style={{ maxWidth: '100%', height: 'auto' }} />
            <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt"
                style={{ width: '300px', marginRight: '10px' }}
            />
            <button onClick={handleSearch} disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
            </button>
           
            <pre style={{ marginTop: '20px', whiteSpace: 'pre-wrap', border: '1px solid #ccc', padding: '10px' }}>
                {result}
            </pre>
            <div style={{ marginTop: '20px' }}>
                <Map />
            </div>
               <h2> Designed by er@! :)  </h2>
        </div>
    );
};

export default GeminiSearch;

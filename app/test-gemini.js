import https from 'https';

const API_KEY = 'AIzaSyB91E6AZNSlttQ0t3ipsoVWeBSDJX1iHyc';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// Define the data payload for the POST request
const postData = JSON.stringify({
    contents: [{
        parts: [{
            text: 'Write a story about a magic backpack.'
        }]
    }]
});

// Define the options for the HTTPS request
const options = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const req = https.request(`${API_URL}?key=${API_KEY}`, options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log('Status Code:', res.statusCode);
        console.log('Body:', body);
    });
});

req.on('error', (e) => {
    console.error('Request Error:', e);
});

req.write(postData);
req.end();

const http = require('http');

const data = JSON.stringify({
  "object": "whatsapp_business_account",
  "entry": [{
    "changes": [{
      "value": {
        "messages": [{
          "from": "5215555555555", // Test phone number
          "text": { "body": "Hola, ¿qué hay de comer hoy?" }
        }]
      }
    }]
  }]
});

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/v1/whatsapp/webhook',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log(`BODY: ${chunk}`);
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
  console.log('Have you started the backend server with "npm run dev" o "node server.js"?');
});

req.write(data);
req.end();

console.log('Enviando mensaje de prueba al webhook local (http://localhost:3001/api/v1/whatsapp/webhook)...');

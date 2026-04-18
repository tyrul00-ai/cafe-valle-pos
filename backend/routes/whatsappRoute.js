const express = require('express');
const router = express.Router();
const { processWhatsAppMessage } = require('../services/aiService');

// WhatsApp Webhook Verification
router.get('/webhook', (req, res) => {
    const verify_token = process.env.WHATSAPP_VERIFY_TOKEN;

    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === verify_token) {
            console.log('[WhatsApp] Webhook Verified.');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    } else {
        res.status(400).send('Invalid request');
    }
});

// WhatsApp Message Reception
router.post('/webhook', async (req, res) => {
    const body = req.body;

    // Check if it's a WhatsApp API Event
    if (body.object) {
        if (body.entry && body.entry[0].changes && body.entry[0].changes[0].value.messages && body.entry[0].changes[0].value.messages[0]) {
            const messageObj = body.entry[0].changes[0].value.messages[0];
            const messageText = messageObj.text.body;
            const senderPhone = messageObj.from;

            console.log(`[WhatsApp] Message received from ${senderPhone}: ${messageText}`);

            // Pass to Gemini AI
            const aiResponse = await processWhatsAppMessage(messageText, senderPhone);

            // Make a POST to the WhatsApp Graph API to reply
            try {
                const url = `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_ID}/messages`;
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        messaging_product: 'whatsapp',
                        to: senderPhone,
                        type: 'text',
                        text: { body: aiResponse.replyText }
                    })
                });
                
                const responseData = await response.json();
                if (!response.ok) {
                    console.error('[WhatsApp] Error al enviar mensaje vía Meta API:', responseData);
                } else {
                    console.log(`[WhatsApp] Mensaje de la IA enviado con éxito a ${senderPhone}.`);
                }
            } catch (error) {
                console.error('[WhatsApp] Excepción al intentar contactar con Meta API:', error);
            }

            res.sendStatus(200);
        } else {
            res.sendStatus(200); // Send 200 for statuses (read/delivered) to stop retries
        }
    } else {
        res.sendStatus(404);
    }
});

module.exports = router;

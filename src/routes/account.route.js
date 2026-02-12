const express = require('express')
const { initWhatsApp, getConnectedAccounts } = require('../whatsapp/client')

const router = express.Router()

// Connect a new WhatsApp account
router.get('/connect-account', (req, res) => {
    const { phone } = req.query;

    if (!phone) {
        return res.status(400).json({ error: 'phone is required' })
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    try {
        initWhatsApp(phone, (qr) => {
            res.write(`data: ${JSON.stringify({ event: 'qr', qr })}\n\n`);
        }, () => {
            res.write(`data: ${JSON.stringify({ event: 'connecting' })}\n\n`);
        }, () => {
            res.write(`data: ${JSON.stringify({ event: 'connected' })}\n\n`);
            res.end();
        }, (err) => {
            if (err?.output?.statusCode === 515) { // Restart required
                res.write(`data: ${JSON.stringify({ event: 'reconnecting' })}\n\n`);
            } else {
                res.write(`data: ${JSON.stringify({ event: 'error', message: 'An error occurred during connection.' })}\n\n`);
                res.end();
            }
        })
    } catch (err) {
        res.write(`data: ${JSON.stringify({ event: 'error', message: err.message })}\n\n`);
        res.end();
    }

    req.on('close', () => {
        console.log(`${phone} Connection closed`);
        // Here you might want to cleanup the session
    });
})

// List connected accounts
router.get('/accounts', (req, res) => {
    res.json({
        accounts: getConnectedAccounts(),
    })
})

module.exports = router

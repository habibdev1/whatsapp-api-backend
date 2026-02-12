const express = require('express')
const { initWhatsApp, isConnected } = require('../whatsapp/client')

const router = express.Router()

router.post('/send-message', async (req, res) => {
    let { from, to, message } = req.body

    if (!from || !to || !message) {
        return res.status(400).json({
            error: 'from, to and message are required',
        })
    }

    from = from.replace(/\D/g, '')
    to = to.replace(/\D/g, '')

    if (!isConnected(from)) {
        return res.status(503).json({
            error: `WhatsApp ${from} not connected`,
        })
    }

    try {
        const sock = await initWhatsApp(from)
        await sock.sendMessage(`${to}@s.whatsapp.net`, { text: message })

        res.json({
            success: true,
            from,
            to,
            message,
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to send message' })
    }
})

module.exports = router

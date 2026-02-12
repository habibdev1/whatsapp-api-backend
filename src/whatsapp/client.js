const makeWASocket = require('@whiskeysockets/baileys').default
const { useMultiFileAuthState, DisconnectReason, Browsers } = require('@whiskeysockets/baileys')
const qrcode = require('qrcode-terminal')

const sessions = {}

function normalizeNumber(number) {
    return number.replace(/\D/g, '')
}

async function initWhatsApp(phoneNumber, onQR, onConnecting, onConnected, onError) {
    if (!phoneNumber) {
        throw new Error('phoneNumber is required')
    }

    phoneNumber = normalizeNumber(phoneNumber)

    if (sessions[phoneNumber]?.sock) {
        return sessions[phoneNumber].sock
    }

    const { state, saveCreds } =
        await useMultiFileAuthState(`auth/${phoneNumber}`)

    const sock = makeWASocket({
        auth: state,
        browser: Browsers.ubuntu('Chrome'),
    })

    sessions[phoneNumber] = {
        sock,
        isConnected: false,
    }

    sock.ev.on('creds.update', saveCreds)

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update

        if (qr) {
            if (onQR) {
                onQR(qr)
            }
            console.log(`\n📱 Scan QR for ${phoneNumber}\n`)
            qrcode.generate(qr, { small: true })
        }

        if (connection === 'open') {
            sessions[phoneNumber].isConnected = true
            if (onConnected) {
                onConnected()
            }
            console.log(`✅ WhatsApp connected: ${phoneNumber}`)
        } else if (connection === 'close') {
            sessions[phoneNumber].isConnected = false

            const shouldReconnect =
                lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut

            if (shouldReconnect) {
                sessions[phoneNumber].sock = null
                console.log(`🔄 Reconnecting ${phoneNumber} in 5s`)
                setTimeout(() => initWhatsApp(phoneNumber, onQR, onConnecting, onConnected, onError), 5000)
            } else {
                console.log(`❌ Logged out: ${phoneNumber}`)
                delete sessions[phoneNumber]
            }

            if(lastDisconnect?.error && onError) {
                onError(lastDisconnect.error);
            }

        } else if (connection) {
            if (onConnecting) {
                onConnecting()
            }
        }
    })

    return sock
}

function isConnected(phoneNumber) {
    phoneNumber = normalizeNumber(phoneNumber)
    return sessions[phoneNumber]?.isConnected === true
}

function getConnectedAccounts() {
    return Object.keys(sessions)
}

module.exports = {
    initWhatsApp,
    isConnected,
    getConnectedAccounts,
}

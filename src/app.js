const express = require('express')
const path = require('path')
const messageRoutes = require('./routes/message.route')
const accountRoutes = require('./routes/account.route')

const app = express()

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

app.engine('html', require('ejs').renderFile)
app.set('view engine', 'html')
app.set('views', path.join(__dirname, 'views'))

app.use('/api', accountRoutes)
app.use('/api', messageRoutes)

app.get('/send-message', (req, res) => {
    res.render('send-message')
})

app.get('/login', (req, res) => {
    res.render('login')
})

app.get('/', (req, res) => {
    res.render('index')
})

module.exports = app

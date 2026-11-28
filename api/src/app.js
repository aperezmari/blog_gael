const express = require('express')
const cors = require('cors')

const postRoutes = require('./routes/post.routes')

const app = express()

//Middlewares
app.use(cors({
    origi: 'http://localhost:5173'
}))

app.use(express.json())

app.use('/api/posts', postRoutes)

app.get('/', (req, res) => {
    res.send('Bienvenido a mi blog, al inicio :D');
});

module.exports = app
const express = require('express')
// Lo instalamos ejecutando:
// npm install express cors

const router = express.Router()

const {
    getAllPosts
} = require('../controllers/post.controllers')

router.get('/', getAllPosts)

module.exports = router

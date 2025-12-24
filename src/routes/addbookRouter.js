const express = require('express')
const router = express.Router()
const addbook = require('../controller/addbook')

router.post('/addbook',addbook)

module.exports = router
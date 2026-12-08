const express = require('express')
const productController = require('../controllers/product.controllers')

const router = express.Router()

router.post('/',productController.createProduct)

router.get('/get-item',productController.getItem)

module.exports = router;
const express = require('express')
const controller = require('../controllers/taxController')
const router = express.Router()

router.post('/api/Tax/AddTax',controller.addTaxAPI)
router.get('/api/Tax/AllTax',controller.allTaxAPI)

router.get('/api/Tax/SingleTax',controller.singleTaxAPI)

router.put('/api/Tax/UpdateTax',controller.updateTaxAPI)
router.delete('/api/Tax/DeleteTax',controller.deleteTaxAPI)


module.exports=router
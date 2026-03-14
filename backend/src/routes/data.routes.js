const express = require("express")
const router = express.Router()

const {addMachineData} = require("../controllers/data.controller")
const {getAnalytics}=require('../controllers/analytics.controller')
const {protect} = require("../middleware/auth.middleware")

router.post("/add-data",protect,addMachineData)
router.get("/analytics/:id", protect, getAnalytics)


module.exports = router
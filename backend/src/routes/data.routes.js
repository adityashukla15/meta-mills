const express = require("express")
const router = express.Router()

const {addMachineData} = require("../controllers/data.controller")
const {protect} = require("../middleware/auth.middleware")

router.post("/add-data",protect,addMachineData)

module.exports = router
const express = require('express')
const router = express.Router()

const { createFactory, getFactories, getFactoryById, deleteFactory } = require('../controllers/factory.controller')

// Import protect middleware
const { protect } = require('../middleware/auth.middleware')

// Routes
router.post("/create", protect, createFactory)
router.get("/my-factories", protect, getFactories)
router.get("/:id", protect, getFactoryById)
router.delete("/:id", protect, deleteFactory)

module.exports = router
const express = require("express");
const router = express.Router();

const { generateESGReport, chatBotQuery } = require('../controllers/aiesg.controller');
const { protect } = require("../middleware/auth.middleware");

// Generate ESG report (Agentic AI)
router.post("/generate-report", protect, generateESGReport);

// Ask chatbot about a report
router.post("/chat", protect, chatBotQuery);


module.exports = router;
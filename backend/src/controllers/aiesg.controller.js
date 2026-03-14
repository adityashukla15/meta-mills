const ESGReport = require("../models/esg.model")
const MachineData = require("../models/machineData.model")
const axios = require("axios");

// ENV variables for API keys
const AGENTIC_API_KEY = process.env.AGENTIC_API_KEY;
const CHATBOT_API_KEY = process.env.CHATBOT_API_KEY;

// 1️⃣ Generate ESG report using Agentic AI
exports.generateESGReport = async (req, res) => {
    try {
        const { factoryId } = req.body;

        // Fetch machine data for the factory
        const data = await MachineData.find({ factory: factoryId });

        if (!data || data.length === 0) {
            return res.status(404).json({ message: "No machine data found for this factory" });
        }

        // Send data to Agentic AI API
        const response = await axios.post(
    "https://trigger.ai-plugin",
    { data },                      
    {
        headers: {
            "Authorization": `Bearer ${AGENTIC_API_KEY}`,
            "Content-Type": "application/json"
        }
    }
);
        const reportData = response.data; 

        
        const esgReport = await ESGReport.create({
            factory: factoryId,
            reportData
        });

        res.json({
            message: "ESG report generated successfully",
            report: esgReport
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// 2️⃣ Chatbot AI endpoint
exports.chatBotQuery = async (req, res) => {
    try {
        const { reportId, question } = req.body;

        const esgReport = await ESGReport.findById(reportId);
        if (!esgReport) {
            return res.status(404).json({ message: "ESG report not found" });
        }

        // Send ESG report + question to Chatbot AI
        const response = await axios.post(
            "https://api.chatbot.ai/ask",
            {
                report: esgReport.reportData,
                question
            },
            {
                headers: {
                    "Authorization": `Bearer ${CHATBOT_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const answer = response.data.answer;

        res.json({
            question,
            answer
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

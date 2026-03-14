const mongoose = require("mongoose");

const esgReportSchema = new mongoose.Schema({
    factory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Factory",
        required: true
    },
    reportData: {
        type: Object, // JSON object with ESG details
        required: true
    },
    generatedByAI: {
        type: String, // which AI generated this: "Agentic" etc
        default: "Agentic"
    }
}, { timestamps: true });

module.exports = mongoose.model("ESGReport", esgReportSchema);

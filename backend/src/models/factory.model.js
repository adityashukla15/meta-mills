const mongoose = require('mongoose')

const factorySchema = new mongoose.Schema({
    factoryName: {
        type: String,
        required: true,
    },
    location: {
        type: String,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,  // Reference user _id
        ref: "User",
        required: true,
    }
}, { timestamps: true }) // small 's' in timestamps

module.exports = mongoose.model('Factory', factorySchema)
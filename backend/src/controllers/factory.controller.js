const Factory = require('../models/factory.model')

// CREATE FACTORY
exports.createFactory = async (req, res) => {
    try {
        const { factoryName, location } = req.body

        if (!factoryName) {
            return res.status(400).json({ message: "Factory name is required" })
        }

        const factory = await Factory.create({
            factoryName,
            location,
            owner: req.user // user id from protect middleware
        })

        res.status(201).json({
            message: "Factory created successfully",
            factory
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// GET ALL FACTORIES OF USER
exports.getFactories = async (req, res) => {
    try {
        const factories = await Factory.find({ owner: req.user })
        res.json({ factories })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// GET SINGLE FACTORY
exports.getFactoryById = async (req, res) => {
    try {
        const factory = await Factory.findById(req.params.id)

        if (!factory) {
            return res.status(404).json({ message: "Factory not found" })
        }

        res.json(factory)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// DELETE FACTORY
exports.deleteFactory = async (req, res) => {
    try {
        const factory = await Factory.findByIdAndDelete(req.params.id)

        if (!factory) {
            return res.status(404).json({ message: "Factory not found" })
        }

        res.json({ message: "Factory deleted successfully" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
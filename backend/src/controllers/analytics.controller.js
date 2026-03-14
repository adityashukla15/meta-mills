const MachineData=require('../models/machineData.model')
const calculateAnalytics=require('../services/analytics.service')

exports.getAnalytics=async (req, res) => {
    try{
        const data=await MachineData.findById(req.params.id)
        const result=calculateAnalytics(data)

        res.json(result)
    }
    catch(error){
        res.status(500).json({
            error:error.message
        })
    }
}
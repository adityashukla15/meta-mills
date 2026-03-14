const MachineData=require('../models/machineData.model')

exports.addMachineData=async(req,res)=>{
    try{

        const data=await MachineData.create(req.body)
        res.json({
            message:"Data stored sucessfully",
            data
        })
    }

    catch(error){
        res.status(500).json({
            error:error.message
        })
    }
    
}
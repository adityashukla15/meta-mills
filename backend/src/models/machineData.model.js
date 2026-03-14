const mongoose=require('mongoose')

const machineDataScheme=new mongoose.Schema({
    factory:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Factory
    },
    electricity:{
        type:Number,
    },
    water:{
        type:Number,
    },
    fuel:{
        type:Number,
    },
    waste:{
        type:Number
    },
    productionUnits:{
        type:Number
    },
    month:{
        type:String
    }

},{timestamps:true})

module.exports=mongoose.model('MachineData',machineDataScheme)
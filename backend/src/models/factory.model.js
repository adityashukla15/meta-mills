const { applyTimestamps } = require("./user.model")

const mongoose=required('mongoose')

const factorySchema=new mongoose.Schema({
    factoryName:{
        type:String,
        required:true,
    },
    location:{
        type:String,
    },
    owner:{
        type:String,
        required:true,
    }

},{timeStamps:true})

module.exports=mongoose.model('Factory',factorySchema)
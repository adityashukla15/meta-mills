const User=require('../models/user.model')

const bcrypt=require('bcryptjs')

const generateToken=require('../utils/generateToken')

exports.register=async(req,res)=>{
    try{
        const{email,name,password}=req.body
        const userExists=await User.findOne({email})

        if(userExists){
            return res.status(400).json({
                message:"User already exists"
            })
        }

        const salt=await bcrypt.genSalt(10)
        
        const hashPassword=await bcrypt.hash(password,salt)

        const user=await User.create({
            name,
            email,
            password:hashedPassword
        })

        const token=generateToken(user._id)
        res.cookie('token',token,{
            httpOnly:true,
            secure:false,
            maxAge:7*24*60*60*1000
        })
        res.json({
            message:"User registered",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })

    }
    catch(error){
        res.status(500).json({
            error:error.message
        })
    }
}

// LOGIN

exports.login = async(req,res)=>{

    try{

        const {email,password} = req.body

        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }

        const token = generateToken(user._id)

        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            maxAge:7*24*60*60*1000
        })

        res.json({
            message:"Login successful",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })

    }
    catch(error){

        res.status(500).json({
            error:error.message
        })

    }

}
// LOGOUT

exports.logout = async(req,res)=>{

    res.cookie("token","",{
        httpOnly:true,
        expires:new Date(0)
    })

    res.json({
        message:"Logged out successfully"
    })

}
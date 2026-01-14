const user = require("../models/user")
const bcrypt = require("bcrypt")

const {generateToken} = require("../middleware/jwtmidlleware")

exports.register = async (req , resp) => {
    try{
        const {name , email , password} = req.body;
        if(!name || !email || !password){
            return resp.status(400).json({message : "All fields are required"})
        }

        const existing = await user.findOne({email})
        if(existing){
            return resp.status(401).json({message : "Email already exists"})
        }

        const hashedPassword = await bcrypt.hash(password , 10)
        const data = await user.create({
            name,
            email,
            password : hashedPassword,
        })

        const result = data.toObject()
        delete result.password
        const token = generateToken(data)

        resp.status(201).json({message : "success" , result , token})
    } catch(err){
        console.log(err);
    }
}

exports.login = async (req , resp) => {
    try{
        const {email , password} = req.body;
        if(!email || !password){
            return resp.status(400).json({message : "All fields are required"})
        }

        const isUser = await user.findOne({email})
        if(!isUser){
            return resp.status(403).json({message : "Email doesn't exists"})
        }

        const matched = await bcrypt.compare(password , isUser.password)
        if(!matched){
            return resp.status(403).json({message : "Email doesn't exists"})
        }

        const result = isUser.toObject()
        delete result.password
        const token = generateToken(isUser)

        resp.status(200).json({message : "success" , isUser , token})
    } catch(err){
        console.log(err);
    }
}

exports.getProfile = async (req , resp) => {
    try{
        const {_id} = req.params;
        const data = await user.findById(_id)

        if(!data){
            return resp.status(404).json({message : "No user found"})
        }

        resp.status(200).json({message : "success" , data})
    } catch(err){
        console.log(err);
    }
}
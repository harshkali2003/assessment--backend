const mongoose = require("mongoose")
const users = new mongoose.Schema({
    name : {
        type : String,
        unique : false,
        required : true,
        trim : true
    },
    email : {
        type : String,
        unique : true,
        required : true,
        trim : true,
        lowercase : true
    },
    password : {
        type : String,
        unique : false,
        required : true,
    },
    role : {
        type : String,
        enum : ["user" , "admin"],
        default : "user"
    }
} , {timestamps : true})

module.exports = mongoose.model("User" , users)
const mongoose  = require("mongoose");

const UserModel  = new mongoose.Schema({
    "name":{
        type:String,
        required:true
    },
    "email":{
        type:String,
        required:true
    },
    "mobilenumber":{
        type:String,
        maxlength:10,
        minlength:10,
        required:true
    },
    "username":{
        type:String,
        maxlength:10,
        minlength:3,
        required:true
    },
    "password":{
        type:String,
        required:true
    }
    
},{timestamps:true});

const Users = mongoose.model("User",UserModel);

module.exports = Users
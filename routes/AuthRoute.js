const authRoute = require("express").Router();
const User = require("../models/User");
const jwt =  require("jsonwebtoken");
const jwtToken     = process.env.JSONWEBSECRET || "";

// THIS ROUTE USE TO CREATE USER
authRoute.post("/create_user",async(req,res)=>{
    

     try{
       const {username,password,email,mobilenumber,name} =  req.body;

   
        await User.create({
            username,
            password,
            email,
            mobilenumber,
            name
        })

        res.status(201).json({"status":true,"msg":"User created successfully"})
    }catch(error)
    {
        res.status(400).json({"status":false,"msg":"Error = "+error.stack})
    }
   

});


authRoute.post("/login",async(req,res)=>{
   try{
        const {username,password} = req.body;

    
        const result = await User.find({username:username,password:password},{name:1,mobilenumber:1});
        
        if(result.length > 0)
        {
            const token = jwt.sign(result[0].toObject(),jwtToken,{
                "expiresIn":"1h"
            })   
         
            res.status(200).json({"status":true,"msg":"Login successfully","token":token})
        }else{
            res.status(400).json({"status":false,"msg":"User not found"})
        }

   }catch(error){
     res.status(400).json({"status":false,"msg":"Error = "+error.stack})
   }
})


module.exports = authRoute
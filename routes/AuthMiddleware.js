const jwt = require("jsonwebtoken");
const jwtToken = process.env.JSONWEBSECRET

const authMiddleware = async(req,res,next) =>{
    const {token} = (req.headers).split(" ")[1];
    try{
    const result = jwt.verify(token,jwtToken)
   
    if(result == null)
    {
        res.status(400).json({
            "status":"false",
            "msg":"Invalid tokens"
        })
        return 
    }
    next()
   }catch(error)
   {
    res.status(400).json({"status":"false","msg":"Token expired","err":error.stack})
   }
}

module.exports = authMiddleware

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YjI4Y2U4N2YyMzhhNGIxNjBlZjNkYjEiLCJuYW1lIjoiQW1vbCBCaGF0bmFnYXIiLCJtb2JpbGVudW1iZXIiOiI3ODM4OTEzNjQzIiwiaWF0IjoxNzk3ODM3NTY1LCJleHAiOjE3OTc4NDExNjV9.1XrrOQ-lfzMv8PtiebEEoDBvZi70T--_AfoDkRF9bvQ
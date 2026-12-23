const mongoose = require("mongoose")

const connect = async () =>{
    try{
     await  mongoose.connect(process.env.MONGODBURL)
        console.log("mongodb connected");
    }catch(error){
        console.log("Error = "+error)
    }
}

module.exports = connect;
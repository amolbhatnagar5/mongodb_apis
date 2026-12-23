const Order = require("../models/Order");

const orderRoute = require("express").Router();

// Creating order
orderRoute.post("/create_order",async(req,res)=>{
    try{ 
        const {
            user_id,
            products,
            total_amount,
            payment_method,
            payment_status,
            order_status,
            shipping_address} = req.body;
        const date = new Date();
        const order_number = date.toLocaleString("sv-SE", {
                                timeZone: "Asia/Kolkata",
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                                hourCycle: "h23"
                            }).replace("-", "").replace("-", "")  

            const result = await Order.create({
                user_id,
                products,
                total_amount,
                payment_method,
                payment_status,
                order_status,
                shipping_address,
                order_number
            })
            
         res.status(201).json({"status":"true","msg":"Order placed successfully"})
           
    }catch(error)
    {
      res.status(400).json({"status":"false","msg":"Error - "+error.stack})
    }

})


// Getting order details
orderRoute.get("/get_orders",async(req,res)=>{
  try{
     const user_recid =  req.body?.user_id
     if(user_recid == "" || typeof(user_recid) == "undefined")
     {
       res.status(200).json({"status":"false","msg":"Please enter valid user id"});
       return
     }
     const result = await Order.find({"user_id":user_recid})

     if(result.length == 0)
     {
        res.status(200).json({"status":"false","msg":"No order found"});
     }

     res.status(200).json({"status":"true","data":result});

  }catch(error)
  {
    res.status(400).json({"status":"false","msg":"Error - "+error.stack})
  }
})

module.exports = orderRoute;
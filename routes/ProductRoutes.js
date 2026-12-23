const Product = require("../models/Product");
const ProductCategory = require("../models/ProductCategory");
const ProductSubCategory = require("../models/ProductSubCategory");

const productRoutes = require("express").Router();

// Add Product Category
productRoutes.post("/create_product_category",async(req,res)=>{
    try{
        const {
            category_name
        } =  req.body;

        const result = await ProductCategory.create({
            category_name
        });

        console.log(result._id)
         
        res.status(201).json({"status":"true","msg":"Product category added successfully"})

    }catch(error){
        res.status(400).json({
            "status":false,
            "msg":"Error  = "+error.stack
        })
    }
})


// Add Product Sub Category
productRoutes.post("/create_product_subcategory",async(req,res)=>{
    try{
        const {
            sub_category_name,
            category_id
        } =  req.body;

        const result = await ProductSubCategory.create({
             sub_category_name,
             category_id
        });

        console.log(result._id)
         
        res.status(201).json({"status":"true","msg":"Product sub category added successfully"})

    }catch(error){
        res.status(400).json({
            "status":false,
            "msg":"Error  = "+error.stack
        })
    }
})


// Add product
productRoutes.post("/create_product",async(req,res)=>{
    try{
        const {
            product_name,
            category_recid,
            description,
            quantity,
            sub_category_recid,
            price
        } =  req.body;

        const result = await Product.create({
            product_name,
            category_recid,
            description,
            quantity,
            sub_category_recid,
            price
        });

        console.log(result._id)
         
        res.status(201).json({"status":"true","msg":"Product added successfully"})

    }catch(error){
        res.status(400).json({
            "status":false,
            "msg":"Error  = "+error.stack
        })
    }
})


// ##########################################################################################################
// ############################### get product, category ,subcategory #######################################
// ##########################################################################################################

// get product catergories
productRoutes.get("/get_categories",async(req,res)=>{
   try{
     const result = await ProductCategory.find();
    
     if(result.length == 0)
     {
        res.status(203).json({"status":"false",data:[],"msg":"No data found"})
     }
     
     res.status(200).json({"status":"true",data:result})
       
   }catch(error){
    res.status(400).json({"status":"false","msg":error.stack})
   }
}) 

// get product sub categories
productRoutes.get("/get_sub_categories",async(req,res)=>{
   try{
     const result = await ProductSubCategory.aggregate([{
        $lookup: {
            from: "productcategories",
            let: {
                catId: "$category_id"
            },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $eq: ["$_id", "$$catId"]
                        }
                    }
                },
                {
                    $project: {
                        category_name: 1
                    }
                }
            ],
            as: "category_details"
        }
    }]);
    
     if(result.length == 0)
     {
        res.status(203).json({"status":"false",data:[],"msg":"No data found"})
     }
     
     res.status(200).json({"status":"true",data:result})
       
   }catch(error){
    res.status(400).json({"status":"false","msg":error.stack})
   }
}) 


// get all product details
productRoutes.get("/get_products",async(req,res)=>{
    try{
       
        const result = await Product.aggregate([
            {
                $lookup:{
                    from:"productcategories",
                    let:{
                        pctid:"$category_recid"
                    },
                    pipeline:[{
                        $match:{
                            $expr:{
                                $eq:["$_id","$$pctid"]
                            }
                        }
                    },
                    {
                       $project: {
                        category_name: 1
                       }
                    }
                    ],
                   as:"category_details"
                }
            },
            {
                $lookup:{
                    from:"productsubcategories",
                    let:{
                        psctid:"$sub_category_recid"
                    },
                    pipeline:[{
                        $match:{
                            $expr:{
                                $eq:["$_id","$$psctid"]
                            }
                        }
                    },
                    {
                      $project: {
                        sub_category_name: 1
                      }
                    }
                    ],
                   as:"sub_category_details"
                }
            }
        ])

        if(result.length == 0)
        {
            res.status(203).json({"status":"false",data:[],"msg":"No data found"})
        }
        
        res.status(200).json({"status":"true",data:result})

    }catch(error){
        res.status(400).json({"status":"false","msg":error.stack})
    }
})

module.exports = productRoutes;
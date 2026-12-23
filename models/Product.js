const mongoose = require("mongoose");

const ProductModel = new mongoose.Schema({
   "product_name":{
      type:String,
      required:true
   },
   "category_recid":{
      type:mongoose.Schema.Types.ObjectId,
      ref:"ProductCategory",
      required:true
   },
   "description":{
      type:String,
      required:true
   },
   "quantity":{
      type:String,
      required:true
   },
   "price":{
      type:String,
      required:true
   },
   "sub_category_recid":{
      type:mongoose.Schema.Types.ObjectId,
      ref:"ProductSubCategory"
   }
},{timestamps:true});

const Product   = mongoose.model("Product",ProductModel);

module.exports = Product;
const mongoose = require("mongoose");

const ProductSubCategoryModel =  new mongoose.Schema({
   "sub_category_name" :{
     type:String,
     required:true
   },
   "category_id":{
      type:mongoose.Schema.Types.ObjectId,
      ref:"ProductCategory"
   } 
},{"timestamps":true});

const ProductSubCategory = mongoose.model("ProductSubCategory",ProductSubCategoryModel);

module.exports = ProductSubCategory
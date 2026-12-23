const mongoose = require("mongoose");

const ProductCategoryModel = new mongoose.Schema({
  "category_name":{
    type:String,
    required:true
  }
},{"timestamps":true});

const ProductCategory = mongoose.model("ProductCategory",ProductCategoryModel);

module.exports = ProductCategory
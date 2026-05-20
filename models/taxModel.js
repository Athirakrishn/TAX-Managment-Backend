const { default: mongoose } = require("mongoose");

const taxSchema = mongoose.Schema({
   taxName:{
    type:String,
    required:true
  },
     taxCode:{
    type:String,
    unique:true
  },
    taxType:{
    type:String,
    required:true
  },
    taxRate:{
    type:String,
    required:true
  },
     description:{
    type:String,
    required:true
  },
       status:{
    type:String,
    required:true
  },
  
  
})
const taxes = new mongoose.model("taxes",taxSchema)
module.exports=taxes
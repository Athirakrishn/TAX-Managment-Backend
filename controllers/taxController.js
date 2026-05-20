const taxes = require('../models/taxModel');
exports.addTaxAPI= async(req,res)=>{
  console.log("inside add tax API");
  const {taxName,taxCode,taxType,taxRate,description,status}=req.body
  const existingTax = await taxes.findOne({taxCode})
  try{
 if(existingTax){
  res.status(409).json("already exist")
 }else{
  const newTax = new taxes({
taxName,taxCode,taxType,taxRate,description,status
  })
  await newTax.save()
  res.status(200).json("successfully added")
 }
  }catch(err){
    res.status(500).json(err)
  }
}

//all tax
exports.allTaxAPI= async(req,res)=>{
  console.log("inside all tax API");
  try{
 const allTax =await taxes.find()
  res.status(200).json(allTax)
 
  }catch(err){
    res.status(500).json(err)
  }
}

//single tax
exports.singleTaxAPI= async(req,res)=>{
  console.log("inside single Tax API");
  try{
   const singleTax = await taxes.findOne()
   res.status(200).json(singleTax)
  }catch(err){
    res.status(500).json(err)
  }
}


//update
exports.updateTaxAPI = async (req, res) => {
  console.log("inside update tax API");

  const {taxCode,taxName,taxType,taxRate,description,status,
  } = req.body;

  try {
    const updateTax = await taxes.findOneAndUpdate(
      { taxCode: taxCode },
      {taxCode,taxName,taxType,taxRate,description,status,},
      { new: true }
    );

    res.status(200).json(updateTax);

  } catch (err) {
    res.status(500).json(err);
  }
};




//delete
exports.deleteTaxAPI = async (req, res) => {
  console.log("inside delete tax API");

  const { taxCode } = req.body;
  try {
    await taxes.findOneAndDelete({ taxCode });
    res.status(200).json("deleted successfully");
  } catch (err) {
    res.status(500).json(err);
  }
};
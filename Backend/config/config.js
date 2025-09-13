const mongoose=require("mongoose");
require("colors")

const URL=process.env.MONGO_URL

const connetdb=async()=>{
    try{
    const connect=await mongoose.connect(URL)
    console.log(`mongodb databse connected  ` .bgCyan.white)
  }
  catch(err){
    console.log(err)
  }
}

module.exports=connetdb;
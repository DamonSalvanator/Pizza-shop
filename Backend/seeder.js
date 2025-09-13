const mongoose=require("mongoose")
const dotenv=require('dotenv')
dotenv.config();
require("colors");
const Pizza =require("./Model/pizzaModel.js")
const pizzas=require("./data/pizza-data.js")
const connetdb=require("./config/config.js")

connetdb();

const importdata=async()=>{
try{
   await Pizza.deleteMany();
   const sampledata=pizzas.map(pizza =>{return {...pizza}})
   await Pizza.insertMany(sampledata);
   console.log("succesfully inserted")
   process.exit()
}
catch(err){
    console.log(err)
    process.exit(1);
}
}

const dataDestroy=()=>{

}

if(process.argv[2]==='-d'){
 dataDestroy()
}
else{
    importdata()
}
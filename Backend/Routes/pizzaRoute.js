const express=require("express");

const route=express.Router();
const pizzaModel=require("../Model/pizzaModel.js")

//GET_ALL_PIZZas
//get requrest
route.get('/getAllPizzas',async(req,res)=>{
    try{
        
        const pizzas=await pizzaModel.find({});
        res.send(pizzas)

    }
    catch(error){
        res.status(500).send({
            success:false,
            messsage:error
        })
        
    }
})


route.post('/addpizza',async(req,res)=>{
    const {pizza}=req.body
    try{
        const newPizza=new pizzaModel({
            name:pizza.name,
            image:pizza.image,
            varients:['small','medium','large'],
            description:pizza.description,
            category:pizza.category,
            prices:[pizza.prices]
        })
        await newPizza.save();
        res.status(200).send({
            message:"New Pizza Added"
        })

    }
    catch(error){
        res.status(500).send({
            success:false,
            messsage:error
        })
        
    }
})


route.post('/getpizzabyid',async(req,res)=>{
    const pizzaid=req.body.pizzaId
    try{
         const pizza=await pizzaModel.findOne({_id:pizzaid})
         res.send(pizza)
        }
      

    
    catch(error){
        res.status(500).send({
            success:false,
            messsage:error
        })
        
    }
})

// route.post('/updatepizza',async(req,res)=>{
//     const updatedpizza=req.body.updatedpizza._id
//     try{
//         const pizza= await pizzaModel.findOne({_id:updatedpizza.id})
//         pizza.name=updatedpizza.name,
//         pizza.description=updatedpizza.description,
//         pizza.image=updatedpizza.image,
//         pizza.category=updatedpizza.category,
//         pizza.price=[updatedpizza.price]
//         await pizza.save();
//         res.status(200).send({
//             message:"Pizza updated",
//             success:true
//         })
//     }
//     catch(error){
//         res.status(500).send({
//             message:"Error while updating",
//             error
//         })

//     }
// })



route.post('/updatepizza', async (req, res) => {
  try {
    const updatedpizza = req.body; // ✅ directly take object sent from frontend

    const pizza = await pizzaModel.findOne({ _id: updatedpizza._id });

    if (!pizza) {
      return res.status(404).send({ success: false, message: "Pizza not found" });
    }

    // ✅ update fields
    pizza.name = updatedpizza.name;
    pizza.description = updatedpizza.description;
    pizza.image = updatedpizza.image;
    pizza.category = updatedpizza.category;
    pizza.prices = updatedpizza.prices; // ✅ assuming prices is { small, medium, large }

    await pizza.save();

    res.status(200).send({
      message: "Pizza updated successfully",
      success: true
    });
  } catch (error) {
    res.status(500).send({
      message: "Error while updating",
      error: error.message
    });
  }
});



// route.post('/deletepizza',async(req,res)=>{
//   const pizzaId=req.body.pizzaId
//   try{
//     const res=await pizzaModel.findOneandDelete({_id:pizzaId})
//     res.status(200).send({
//         message:"pizza deleted",
//         success:true
//     })
// }
// catch(error){
//      res.status(400).send({
//         message:"error occured",
//         success:"false",
//      })
// }
// })

route.post('/deletepizza', async (req, res) => {
  const pizzaId = req.body.pizzaId;
  try {
    await pizzaModel.findOneAndDelete({ _id: pizzaId });
    res.status(200).send({
      message: "Pizza deleted successfully",
      success: true,
    });
  } catch (error) {
    res.status(400).send({
      message: "Error occurred",
      success: false,
      error: error.message,
    });
  }
});

module.exports=route;
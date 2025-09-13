const express=require("express")
const router=express.Router()
const {v4: uuidv4}=require("uuid")
const Order=require("../Model/orderModel")

const stripe=require("stripe")("dasgfhdftbre5436bdvsggggc346r jf")//random not a stripe key

router.post("/placeorder",async(req,res)=>{
const {token,subTotal,currentUser,cartItems}=req.body

try{
  const customer=await stripe.customer.create({
    email:token.email,
    source:token.id


  })
  const payment=await stripe.charges.create({
    amount:subTotal*100,
    currency:'inr',
    customer:customer.id,
    receipt_email:token.email,
  },{
    idempotencyKey: uuidv4()
  })
  if(payment){
    const newOrder=new Order ({
       name:currentUser,
       email:currentUser.email,
       userId:currentUser._id,
       orderIrems:cartItems,
       orderAmount:subTotal,
       shippingAddress:{
        street:token.card.address_line1,
        city:token.card.address_city,
        city:token.card.address_country,
        pincode:token.card.address_zip,
       },
       transectionId:payment.source.id,
    })
    newOrder.save()
}
  else{
    res.send('payment Failed')
  }
}
catch(error){
    res.status(400).send({
        message:"something went wrong",
        error:error.stack
    })
}
})

module.exports=router
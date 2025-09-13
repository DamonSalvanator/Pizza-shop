const mongoose=require("mongoose")

const orderSchema=mongoose.Schema({
    name:{
        type:String,
        require:[true,"order name required"]
    },
    email:{
        type:String,
        required:[true,'email is Required']
    },
    userid:{
     type:String,
    //  required:true,
    },
    orderItems:[],
    shippingAddress:{
        type:Object,
    },
    orderAmount:{
     type:String,
    //  required:true
    },
    isDelivered:{
   type:String,
//    required: true,
    },
    transectionId:{
    type:String,
    // required: true
    }
}, {timestamps:true})

module.exports=mongoose.model('order',orderSchema)
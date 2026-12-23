const mongoose=require('mongoose')

const testimonySchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    }, 
   feedback:{
        type:String,
        required:true
    }, 
    satus:{
        type:String,
        default:'Pending'
    }
}) 
const testimonials=mongoose.model("testimonials",testimonySchema)
module.exports=testimonials
const mongoose=require('mongoose')

const userdownloadSchema=new mongoose.Schema({
    recipeId:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    }

})
const userdownloads=mongoose.model("userdownloads",userdownloadSchema)
module.exports=userdownloads
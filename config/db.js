const mongoose=require('mongoose')

mongoose.connect(process.env.CONNECTION_STRING).then(res=>{
    console.log("server connected with Database");
    
}).catch(err=>{
    console.log(err);
    console.log("connection failed");
    
    
})
const testimonials=require('../models/testimonyModel')

exports.addTestimonyController=async(req,res)=>{
    console.log("inside addTestimonyController");

    const {name,email,feedback}=req.body
    try{
        const newFeed=await testimonials.create({name,email,feedback})
        res.status(201).json(newFeed)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.getTestimonyController=async(req,res)=>{
    console.log("inside getTestimonyController");

    try{
        const Feedbacks=await testimonials.find({satus:'Approved'})
        res.status(200).json(Feedbacks)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.getAllTestimonyController=async(req,res)=>{
    console.log("inside getAllTestimonyController");

    try{
        const Feedbacks=await testimonials.find()
        res.status(200).json(Feedbacks)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.updateTestimonyController=async(req,res)=>{
    console.log("inside updateTestimonyController");
    const {id}=req.params 
    const status=req.query.status


    try{
        const existingTestimony=await testimonials.findById({_id:id})
        existingTestimony.satus=status
        await existingTestimony.save()
        res.status(200).json(existingTestimony)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
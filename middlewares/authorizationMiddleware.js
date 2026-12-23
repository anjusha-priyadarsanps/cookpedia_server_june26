const jwt=require('jsonwebtoken')

const jwtMiddleare=(req,res,next)=>{

    const token=req.headers['authorization'].split(" ")[1]
    if(token){

        try{

            const jwtResponse=jwt.verify(token,process.env.JWTPASSWORD)
            req.payload=jwtResponse.userId
            next()


        }
        catch(err){
            res.status(401).json("authorization failed..invalid token")
        }

    }
    else{
        res.status(401).json("authorization failed...token is missing")
    }

}
module.exports=jwtMiddleare
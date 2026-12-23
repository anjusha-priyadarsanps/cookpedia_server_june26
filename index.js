require('dotenv').config()
const cors=require('cors')
const  express=require('express')
require('./config/db')
const router=require('./routes/routes')

const server=express()

server.use(cors())
server.use(express.json())
server.use(router)

const PORT=process.env.PORT

server.listen(PORT,()=>{
    console.log(`server started`);
    
})

server.get('/',(req,res)=>{
    res.status(200).send(`server running and waiting for client request`)

})
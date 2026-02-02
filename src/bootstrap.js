import express from 'express'
import { NODE_ENV, port } from '../config/config.service.js';
import { checkDBConnection, syncDBConnection } from './DB/db.connection.js';
import { authRouter, commentRouter, postRouter, userRouter } from './modules/index.js';

async function bootStrap() {
    const app = express();
    
    app.use(express.json())
    // router
    app.use('/user' , userRouter)
    app.use('/auth' , authRouter)
    app.use('/post' , postRouter)
    app.use('/comment' , commentRouter)

    // DB Connection
    await checkDBConnection()
    // SYNC 
    await syncDBConnection()
     app.use((error,req,res,next)=>{
        const status = error.cause?.status ?? 500;
        return res.status(status).json({
            error ,
            error_message : status == 500 && NODE_ENV == 'production' ?  'something went worng' : error.message ?? `something went worng`,
            stack: NODE_ENV == "development" ? error.stack : undefined
            
        })  
    })
    app.use('{/*dummy}' , async(req,res,next)=>{
        return res.status(500).json({message : `application Invalid Routing`})
    })

app.listen(port , ()=>{
    console.log(`server is running on ${port} ✈️`);
    
})
}
export default bootStrap
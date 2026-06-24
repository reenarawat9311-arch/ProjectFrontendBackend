import dotenv from "dotenv"
dotenv.config({
    path:'./.env'
})

import connectDB from "./db/db.js";
import {app} from "./app.js"
console.log(process.env.MONGODB_URL);
connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server running at port: ${process.env.PORT}`);
    })
})
.catch((error)=>{
    console.log("MongoDB Connection Failed: ",error);
})
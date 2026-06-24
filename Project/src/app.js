import express from "express"
import cookieparser from "cookie-parser"
import cors from "cors"
const app = express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use((express.json({limit:"16kb"})));
app.use(express.urlencoded({extended:true, limit :"16kb"}));
app.use(cookieparser())

import userRoute from "./routes/user.routes.js"
app.use("/user",userRoute);

export{app}
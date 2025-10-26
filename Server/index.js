import cors from "cors"
import dotenv from "dotenv"
import express from "express"
dotenv.config()

const app=express();
    app.use(express.json());
    app.use(cors());

app.get("/",(res,req)=>{
    res.json({
        message:"server is on ",
    });
});
const PORT = process.env.PORT || 8080;

app.listen(PORT,()=>{
    console.log(`sever is on ${PORT}`)
})

import express from "express";
import config from "./config/config.js";
import userRoute from "./routes/user.routes.js"

const app = express();

app.get("/" , (req, res)=> {
    res.send("Home page")
});

app.get("/about" , (req , res)=>{
    res.send("About page")
})

app.use("/", userRoute)


app.listen(config.port, ()=>{
    console.log(`Server running at port ${config.port}...`);
})
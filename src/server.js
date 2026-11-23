import express from "express";

const app = express();

app.get("/" , (req, res)=> {
    res.send("Home page")
});

app.get("/about" , (req , res)=>{
    res.send("About page")
})



app.listen(8000, ()=>{
    console.log("Server is running..")
})
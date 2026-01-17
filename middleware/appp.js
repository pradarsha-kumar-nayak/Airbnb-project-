const express=require("express");
const app=express();
const ExpressError=require("./ExpressError");

const check=(req,res,next) =>{
   let { token} =req.query;
   if(token === "giveaccess"){
        next();
   }else{
      throw new ExpressError(401,"ACCES DENIED");
   }
  
};


app.get("/api",check,(req,res)=>{
    res.send("data");
})

app.get("/",check,(req,res)=>{
    res.send("hi i am root");
})

app.get("/random",(req,res)=>{
    res.send("this is a random page");
})

app.get("/err",(req,res)=>{
    abcd=abcd;
})

app.use ((err,req,res,next)=>{
  let {status=500,message}=err;
    // next(err);
 res.status(status).send(message);
});

app.listen(3000,()=>{
    console.log("server listing to port 3000");
})


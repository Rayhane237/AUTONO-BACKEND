const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const User = require("./models/Users")


const app =express()
app.use(cors({origin:["http://localhost:5173"]}))
app.use(express.json());

app.post("/postuler", async(req,res)=>{
try{

  console.log("received data", req.body);
//get user payloads in user.js +install bcryptjs
 const{name,famName,email,phone,poste,urlCv,linkedin,comment}=req.body 
  
 if(!name || !famName || !email || !phone || !poste || !urlCv || !linkedin || !comment){
    return res.status(400).json({message:"u must fill  all your informaitions bitch"})
 }
//verify if user exists by his email unique 
  const userExists = await User.findOne({email:email})
  if(userExists){
     return res.status(400).json({message:"email already exists "})

  }
//create user post 
const newUserPost = new User({
    name,
    famName,
    email,
    phone,
    poste,
    urlCv,
    linkedin,
    comment,

});
await newUserPost.save()
//send response-----------
  res.status(201).json({message:"user has been created successfully" ,data:newUserPost})
 }catch(error){
    console.log("error in postuler is :",error);
    res.status(500).json({message:"something went wrong sorry"} )
};

})



//gotta connect my server with my DB through this link+name of my mongodb project users-app as a param
mongoose.connect("mongodb://localhost:27017/Autono-app",
    {serverSelectionTimeoutMS:5000
         })
 
.then(()=>{
    console.log(" MONGODB connected")
//gotta import my server port in my db when the connection starts
    app.listen(5000, () => {
      console.log("Express started");
    });
})
.catch((err)=>{console.log( "MongoDB connection error"  , err.message)})


const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./Schema/userSchema');
const foodModel = require('./Schema/foodSchema');
const trackModel = require('./Schema/trackSchema');
require('dotenv').config();
const helmet = require('helmet')
const limiter = require('express-rate-limit')
const cors = require('cors')



//Create a Server
const app = express();
app.use(express.json())
app.use(helmet())
app.use(cors())


const rateLimit = limiter.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"Please Try After 5 min"
})
app.use("/login",rateLimit)
app.use("/register",rateLimit)

// Middleware

function middleware(req,res,next){
    let auth = req.headers.authorization
  if(!auth){
    res.status(401).send({"message":"Unauthorized User "})
  }
  else{
    let token = auth.split(" ")[1];
    if(!token){
        res.status(401).send({"message":"Unauthorized user"})
    }
    else{
        jwt.verify(token,process.env.secret_Key,(err,success)=>{
            if(success){
                req.user = success;
                console.log(success)
            next()
        }
        else{
            res.status(401).send({"message":"Invalid token"})
        }
    })
  }
}
}

// Auth Middleware
function AuthMiddleware(req,res,next){
    if(req.user.role != "admin"){
        res.status(401).send({"message":"Only Admins are allowed"})
    }
    else{
        next()
    }
}


//Register Endpoint
app.post('/register',(req,res)=>{
    let userCred = req.body;
    try{
        bcrypt.hash(userCred.password,10,async(err,hpass)=>{
            if(hpass){
                  userCred.password = hpass;
                    let data = await userModel.create(userCred)
                    res.status(201).send({"message" : "User Created Succesfully"})
            }
        })
    }
    catch(err){
        console.log(err)
    }
}) 

// Login Endpoint
app.post("/login",async(req,res)=>{
   let userCred = req.body;
   try{
    let data = await userModel.findOne({email:userCred.email})
    if(!data){
        res.send({"message": "User Not Found"})
    }
    else{
        bcrypt.compare(userCred.password,data.password,(err,success)=>{
            if(success){
                jwt.sign({_id:data._id,role:data.role,email:data.email},process.env.secret_Key,(err,token)=>{
                    if(token){
                        res.send({"message":"Login successful","Token":token})
                    }
                    else{
                        res.send({"message":"Token is not generated"})
                    }
                })
            }
            else{
                res.send({"message":"Incorrect password"})
            }
        })
    }
   }
   catch(err){ 
         console.log(err)
   }
})

//Foods Endpoint
 app.get('/foods',middleware,async(req,res)=>{
    //res.send("Loading")
    try{
        let data = await foodModel.find()
        res.status(201).send(data)
    }
    catch(err){
        console.log(err)
    }
 })

// Searching a Specific Food items
app.get("/foods/:name",middleware,async(req,res)=>{
    let userFood = req.params.name
    try{
        let data = await foodModel.find({name:{$regex:userFood,$options:'i'}})
        if(!data){
        res.status(404).send({"message":"Food item not found"})
    }
    else{
        res.status(200).send(data)
    }
    }
    catch(err){
            res.status(500).send({"messagew":"Server is failed"})
            console.log(err)
    }
})

// adding a food data into track
app.post("/add",middleware,async(req,res)=>{
    let userData = req.body;
    try
    {
       let data = await trackModel.create(userData);
       res.status(201).send({"message":"Food item is added to track"})
    }
    catch(err){
            res.status(500).send({"messagew":"Server is failed"})
            console.log(err)
    }
})

// Tracking my food i have eaten
app.get("/mytrack/:id",middleware,async(req,res)=>{
    let id = req.params.id;
    try{
        let data = await trackModel.findOne({userId:id})
        res.status(200).send(data)
    }
       catch(err){
            res.status(500).send({"messagew":"Server is failed"})
            console.log(err)
    }
})


// Tracking My Food Based on User ID and Date
app.get("/mytrack/:id/:date",middleware, async (req, res) => {

    let Id = req.params.id;
    let date =  new Date(req.params.date);
    let stringDate = date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear()
    try {

        let data = await trackModel.find({userId: Id,date: stringDate }).populate('userId').populate('foodId')
        res.status(200).send(data);

    }
    catch (err) {
        res.status(500).send({ "message": "Server failed to load" });
        console.log(err);
    }

});

// users endpoint
app.get("/uses",middleware,AuthMiddleware,async(req,res)=>{
    try{
        let data = await userModel.find()
        res.status(200).send(data)
    }
    catch(err){
        res.status(500).send({"message":"Server failed"});
        console.log(err);
    }
})

// Add new dish Endpoint
app.post("/addnew",middleware,AuthMiddleware,async(req,res)=>{
    let userData = req.body;
    try
    {
       let data = await foodModel.create(userData);
       res.status(200).send({"message":"New Food item is added"})
    }
    catch(err){
            res.status(500).send({"messagew":"Server is failed"})
            console.log(err)
    }
})



// mongodb connection

mongoose.connect(process.env.MONGO_URL)
 .then(()=>{
    console.log("Connected to database")})
 .catch((err)=> console.log(err))

// Assigninig a Port Number

app.listen(process.env.port,()=>{
    console.log('Server is running on port 3000');
})
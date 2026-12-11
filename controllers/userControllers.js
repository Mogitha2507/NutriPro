const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../Schema/userSchema');




const register = (req,res)=>{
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
}


const login = async (req,res)=>{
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
}




module.exports = {login,register};
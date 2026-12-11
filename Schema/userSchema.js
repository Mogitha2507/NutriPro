const mongoose = require('mongoose');
let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"],
        minlength:[3,"Atleast 3 character Needed in Name"]
    },
    age:{
        type:Number,
        required:[false],
        min:[18,"Age should be atleast 18"]
    },
    email:{
        type:String,
        unique:[true,"Email already registered"],
        required:[true,"Please Pass Email id"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Min 8 char are required"]
    },
    height:{
        type:Number,
        required:[true,"Height Field is mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight Field is mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role is mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})


let userModel = mongoose.model("users",userSchema);


module.exports = userModel;
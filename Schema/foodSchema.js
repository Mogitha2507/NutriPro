const mongoose = require('mongoose');
let foodSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"],
        minlength:[3,"Atleast 3 character Needed in Name"]
    },
    category:{
        type:String,
        required:[true,"Category is required"],
        enum:["Fruits","Indian Dishes","Grains"]
    },
    image:{
        type:String,
        required:[true,"image is required"]
    },
    servingSize:{
        type:Number,
        required:[true,"Serving size is required"],
        default:"100"
    },
    servingUnit:{
        type:String,
        required:[true,"Serving unit is required"],
        default:"g"
    },
    calories:{
        type:Number,
        required:[true,"Calories"]
    },
    protein:{
        type:Number,
        required:[true,"Calories"]
    },
    carbs:{
        type:Number,
        required:[true,"Calories"]
    },
      fats:{
        type:Number,
        required:[true,"Calories"]
    },
    fiber:{
        type:Number,
        required:[true,"Calories"]
    },
    sugar:{
        type:Number,
        required:[true,"Calories"]
    },
    saturatedFat:{
        type:Number,
        required:[true,"Calories"]
    },
    cholesterol:{
        type:Number,
        required:[true,"Calories"]
    },
    sodium:{
        type:Number,
        required:[true,"Calories"]
    },
    potassium:{
        type:Number,
        required:[true,"Calories"]
    },
    vitaminC:{
        type:Number,
        required:[true,"Calories"]
    },
    calcium:{
        type:Number,
        required:[true,"Calories"]
    },
    iron:{
        type:Number,
        required:[true,"Calories"]
    },
    foodType: {
        type: String,
        required: true,
        enum: ["Vegetarian", "Non-Vegetarian"]
    }


},{timestamps:true})

let foodModel = mongoose.model("foods",foodSchema);
module.exports = foodModel;
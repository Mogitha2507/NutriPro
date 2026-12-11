const mongoose = require('mongoose')
let trackSchema = mongoose.Schema({
   userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users",
    required:[true,"UserId is mandatory"]
   },
   foodId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"foods",
    required:[true,"Foodid is mandatory"]
   },
   date:{
    type:String,
    default: () => {
        const d = new Date();
        return `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
    }
   },
   quantity:{
    type:Number,
    required:[true,"Quantity is mandatory"]

   }
},{timestamps:true})




let trackModel = mongoose.model("tracks",trackSchema)


module.exports = trackModel;
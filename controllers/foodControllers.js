const foodModel = require('../Schema/foodSchema');


const foods = async(req,res)=>{
    //res.send("Loading")
    try{
        let data = await foodModel.find()
        res.status(201).send(data)
    }
    catch(err){
        console.log(err)
    }
 }



 const search = async(req,res)=>{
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
}


let AddNewFood = async(req,res)=>{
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
}



module.exports = {foods,search,AddNewFood};
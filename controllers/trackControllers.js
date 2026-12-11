const trackModel = require('../Schema/trackSchema');


const AddToTrack = async(req,res)=>{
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
}



const track = async(req,res)=>{
    let id = req.params.id;
    try{
        let data = await trackModel.findOne({userId:id})
        res.status(200).send(data)
    }
       catch(err){
            res.status(500).send({"messagew":"Server is failed"})
            console.log(err)
    }
}


const trackById =  async (req, res) => {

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

};
 module.exports = {AddToTrack,track,trackById};
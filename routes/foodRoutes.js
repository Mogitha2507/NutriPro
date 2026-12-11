const express=require('express');
const router = express.Router()


const {foods,search,AddNewFood} = require('../controllers/foodControllers');



const{middleware,adminMiddleware} = require('../middlewares/Authmiddleware');



router.get("/foods",middleware,foods)
router.get("/foods/:name",middleware,search)
router.post("/addnew",middleware,adminMiddleware,AddNewFood)


 module.exports=router;

const express = require('express');
const router = express.Router()

const{AddToTrack,track,trackById}=require('../controllers/trackControllers');
const{middleware,adminMiddleware}=require('../middlewares/Authmiddleware');



router.post("/add",middleware,AddToTrack)
router.get("/mytrack/:id",middleware,track);
router.get("/mytrack/:id/:date",middleware,trackById);

module.exports=router;
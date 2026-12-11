const express = require('express')
const router = express.Router()




const{login,register}= require('../controllers/userControllers');
const rateLimit = require('../middlewares/rateLimitMiddleware')

router.post("/login",rateLimit,login)
router.post("/register",rateLimit,register)


module.exports = router;
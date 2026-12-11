const express = require('express');
const helmet = require('helmet');
const cors = require('cors')

// Getting Route configuration

const userRoutes = require('./routes/userRoutes');
const foodRoutes = require('./routes/foodRoutes');
const trackRoutes = require('./routes/trackRoutes');


// Creating Server
const app = express()


// Applying Middleware and Security to all Routes
app.use(express.json());
app.use(helmet());
app.use(cors());


// Routes

app.use("/api/users",userRoutes);
app.use("/api/tracks",trackRoutes);
app.use("/api/foods",foodRoutes)




module.exports=app;
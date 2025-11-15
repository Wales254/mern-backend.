const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req,res)=>res.status(200).json({status:'API is running'}));
app.use(require('./middleware/errorHandler'));
app.use(helmet()); // Secure HTTP headers
app.use(morgan('combined')); // Logging
app.use(require('./middleware/errorHandler'));
const PORT=process.env.PORT||5000;
mongoose.connect(process.env.MONGO_URI,{useNewUrlParser:true,useUnifiedTopology:true}).then(()=>app.listen(PORT,()=>console.log(`Server running on port ${PORT}`))).catch(err=>console.error(err));
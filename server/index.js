const express=require('express');
const cors = require('cors');
const app=express();
const dotenv=require('dotenv');
dotenv.config();

const { ConnectDB } = require('./config/db');

// Middleware
app.use(cors());
app.use(express.json());

// Connect to database
ConnectDB();

// Routes
app.use('/api/products', require('./controller/product'));

app.get('/health',(req,res)=>{
    res.send('Backend is healthy');
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

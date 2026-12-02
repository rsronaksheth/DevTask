const express = require('express');
require('dotenv').config();
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes');
const cors = require('cors');
const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(cookieParser());
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
app.use('/tasks',taskRoutes);
app.use('/auth', authRoutes);

app.get('/',(req,res)=>{
    res.send("Got get req")
})

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
});
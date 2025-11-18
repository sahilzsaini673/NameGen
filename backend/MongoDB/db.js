const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("✔️  Connected to DataBase");
    } catch (error) {
        console.log("❌  Failed to connect DataBase");
    }
}

module.exports = connectDB;
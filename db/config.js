// db/config.js
const mongoose = require("mongoose");
const {DB_NAME} = require("../src/constant.js");

const connectDB = async () => {
  try {
     const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
     
    console.log(` \n MongoDB connected ! DB host: 
    ${connectionInstance.connection.host}`);
     

  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

const dotenv = require("dotenv")
dotenv.config({
    path:"./.env"
})

const app = require("./app.js");
const connectDB = require("../db/config.js");
const PORT = process.env.PORT || 8000;

connectDB()
.then(()=>{
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
        
    })
})
.catch((err)=>{
    console.log("MongoDB connection error",err);
    
})
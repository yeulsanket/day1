


const mongoose = require("mongoose");

function goconnect(){
mongoose.connect(process.env.MONGO_URl)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("Connection Error:", err);
});}
module.exports = goconnect
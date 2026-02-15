const mongoose = require ("mongoose");
const scheme = mongoose.Schema({
    title :String,
    discription:String,
    age :Number
})

const model = mongoose.model("notes" , scheme)
module.exports  = model;
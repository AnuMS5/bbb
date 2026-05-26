const mongoose = require('mongoose')

const schema=mongoose.Schema({
    Name:String,
    Age:Number,
    Dept:String,
    Mark:Number


})
const stuModel=mongoose.model("student",schema)
module.exports=stuModel
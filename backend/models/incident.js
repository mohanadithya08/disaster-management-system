const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

phone:{
type:String,
required:true
},

type:{
type:String,
required:true
},

severity:{
type:String,
required:true
},

location:{
type:String,
required:true
},

lat:{
type:Number
},

lng:{
type:Number
},

status:{
type:String,
default:"Pending"
},

time:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("Incident",incidentSchema);

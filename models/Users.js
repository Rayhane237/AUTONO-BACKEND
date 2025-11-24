const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    famName:{type:String, required:true},
    email:{type:String , required:true},
    phone:{type:Number , required:true} ,
    poste:{
        type:String,
        required:true,
        enum:[
           "Ingénieur Électricien",
           "Scientifique des Données",
           "Chercheur en IA",
           "Chercheur en Apprentissage Profond",
        ]

    },
    urlCv:{type:String, required:true},
    linkedin:{type:String, required:true},
    comment:{type:String , required:true},

} ,{collection:"autonos"} )
module.exports =mongoose.model("User",userSchema)
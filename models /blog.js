const {Schema, model}= require('mongoose');

const blogschema= new Schema({
    title:{
        type: string,
        required: true,
    },

    body:{
        type: string,
        required : true,
    },
     
    coverimageURL:{
        type: string,
        required: false,
    },

    createdby:{
        type: Schema.type.Objectid,
        ref: "user"
    },
},
{timestamp: true});
const Blog=model("blog", blogschema);
module.exports= Blog
const {Schema, model}= require('mongoose');

const  blogcomment= new Schema({
    blogid:{
        type: Schema.Types.ObjectId,
        ref: "blog",
       
    },

    createdby:{
        type: Schema.Types.ObjectId,
        ref: "user",
       
    },

    content:{
        type: String,
        required: true,
    },
},
{timestamps: true});

module.exports= model("Comment", blogcomment);              
const {Router}= require('express');
const router= Router();
const User= require('./models/user');
const multer= require('multer');
const path= require('path');
const blog= require('../models/blog');
const comment= require('../models/comment');

const storage= multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, 'public/uploads/');        
    },
    filename: function(req,file,cb){
        cb(null, Date.now() + path.extname(file.originalname));
    }
});


const upload= multer({storage: storage});

  router.get("/add-new", (req,res)=>{
    return res.render("addblog", {
        user:req.user
    })
  })


  router.get("/:id", async(req,res)=>{
    const blogid= req.params.id;
    const blogdetails= await blog.findById(blogid).populate('createdby');
    const blogcomments= await comment.find({blogid: blogid}).populate('createdby').sort({createdAt: -1});
    
    return res.render("blogdetails", {
        user: req.user,
        blog: blogdetails,
        comments: blogcomments,
    })
  })    

  router.post("/comment/:blogid", async(req,res)=>{
    const blogid= req.params.blogid;
    const {content}= req.body;

    await comment.create({
        blogid: blogid,
        createdby: req.user.id,
        content: content,
    });

    return res.redirect("/blog/${blogid}");
  })    

   router.post("/",upload.single("coverimage"), async(req,res)=>{

    const {title, body}= req.body;
    const coverimageURL= req.file ? req.file.filename : null;

    const Blog =awaitblog.create({
        title,
        body,
        coverimageURL,
        createdby: req.user.id,
    });      
    return res.render("/blog/${Blog._id}" )
  })



module.exports= router;
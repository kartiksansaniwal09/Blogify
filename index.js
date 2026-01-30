const path = require("path");
const express = require('express');
const app = express();
const mogoose = require('mongoose');
const blog= require('./models/blog');

const cookieParser = require('cookie-parser');
app.use(cookieParser());    

    
const {checkforauthentication} = require('./middlewares/authentication');  

app.use(checkforauthentication('token'));
mongoose.connect('mongodb://localhost:27017/blogoify').then(e=>console.log("connected to db")).catch(err=>console.log("error in db connection"));

const User = require('./models/user');
const userRoute= require('./routes/user');
const blogRoute= require('./routes/blog');
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, './public')));


const port =8000;

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.get('/',async(req,res)=>{
    const allblogs= await blog.find({}).sort({createdAt: -1});
    res.render("home",{
        user: req.user,
        blogs: allblogs,
    });
});



app.use('/user',userRoute);
app.use('/blog',blogRoute);
app.listen(port, ()=>{
    console.log(`server is running on port :${port}`)
});

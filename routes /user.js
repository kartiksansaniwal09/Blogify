
const {Router}= require('express');
const router= Router();
const User= require('./models/user');

router.get("/signin",(req,res)=>{
    return res.render("signin");
})


router.get('/signup',(req,res)=>{
    return res.render('signup');
})

router.post('/signin',async(req,res)=>{
    const{full_name,email,password}= req.body;
    await User.create({
        full_name,
        email,
        password,
    })

    return res.redirect('/')
})


router.post("signin", async(req,res)=>{
    const {email, password}= req.body;

    try{
 const token= await User.matchpasswordand_generate_token(email, pasword);
   
    return res.cookie("token", token, {httpOnly: true}).redirect('/');

    }
    catch (error){
        return res.render("signin", {error: "incorrect email or password"});
    }
    
})


module.exports= router;
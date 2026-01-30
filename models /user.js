const {Schema, model}= require('mongoose');
const {createHmac,randomBytes}= require('crypto');
const userschema= new Schema({
    full_name:{
        type: string,
        required: true,
    },

    email:{
        type: string,
        required: true,
        unique: true, 
    },

    salt:{
        type: string,
        required: true,
    },

    password:{
        type: string,
        required: true,
    },

    profileimage:{
        type: string,
        default: '/images/download.jpeg',
    },

    role:{
        type: string,
        enum: ['user','admin'],
        default: 'user',
    },
},{timestamps: true});

userschema.pre('save', function (next) {
        const salt= randomBytes(16).toString('hex');
        const hashedpassword= createHmac('sha256', salt).update(this.password).digest('hex');
        this.salt= salt;
        this.password= hashedpassword;
        next();
    }),

    userschema.static("matchpasswordand_generate_token", async function(email, password){
        const user= this.findOne({email});
        if (!user) throw new Error("user not found");
          
        const hashedpassword= createHmac('sha256', user.salt).update(password).digest('hex');
        if (hashedpassword !== user.password) throw new Error("invalid password");
        const token = generateToken(user);
        return token;                   
    })
    

module.exports=model('User', userschema);

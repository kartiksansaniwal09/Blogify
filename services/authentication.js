const JWT= require('jsonwebtoken');
const User= require('../models/user');  
const secretkey= "your"
function generateToken(user){
    const payload={
        id: user._id,
        email: user.email,
        role: user.role,
    }
    const token = JWT.sign(payload, secretkey);
    return token;
}

function verifyToken(token){
    try {
        const payload= JWT.verify(token, secretkey);
        return payload;
    } catch (error) {
        throw new Error("invalid token");
    }   
}
 module.exports= {
    generateToken,
    verifyToken,
 }


const { validateToken } = require('..services/authentication');
function checkforauthentication(tokencookie){
    return (req,res,next)=>{
        try {
            const token= req.cookies[tokencookie];
            if (!token) throw new Error("no token found");
            const payload= validateToken(token);
            req.user= payload;
            next();
        } catch (error) {
            return res.status(401).json({error: "unauthorized"});
        }
}
}
module.exports= {
    checkforauthentication,
}
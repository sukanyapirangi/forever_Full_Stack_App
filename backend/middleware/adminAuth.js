import jwt from "jsonwebtoken"

const adminAuth = async (req, res, next)=>{
    try {
        let token = req.headers.token;
        console.log("TOKEN RAW:", token);
        console.log("TYPE:", typeof token);
        
        if ( token && typeof token === "object") {
            token = token.token;
        }
        console.log("token",token);
        
        
        if(!token){
            return res.json({success:false,message:"Not Authorised"})
        }
        const token_decode =jwt.verify(token,process.env.JWT_SECRET);
        if(token_decode.email !== process.env.ADMIN_EMAIL){
            return res.json({success:false,message:"Not authorised login again"})
        }
        next()
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})      
    }
}

export default adminAuth
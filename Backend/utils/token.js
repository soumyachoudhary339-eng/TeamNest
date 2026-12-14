import jwt from "jsonwebtoken"
export const genrateToken = (id,time)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn:time
    })
}
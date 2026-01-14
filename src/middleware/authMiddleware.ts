import express, { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'


export const middleware = (req:Request,res:Response,next:NextFunction)=>{
    try {
        const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer")){
            return res.status(401).json({
                message:'Authorization header missing'
            })
        }
         
        const token = authHeader.split(" ")[1]

        if(!token){
            return res.status(401).json({
                message:'Token missing after Bearer'
            })
        }
    
        const decodedJwt = jwt.verify(token,process.env.JWTSECRET as string);

        if(!decodedJwt){
            return res.status(401).json({
                message:'Token invalid'
            })
        }
        
        (req as any).user = decodedJwt

        next()

    } catch (error) {
        console.error('Error in auth middleware',error)
        res.status(500).json({
            message:'Internal server error'
        })
    }
}
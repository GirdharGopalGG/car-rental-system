import express, { Request, Response } from 'express'
import { prisma } from '../lib/prisma.js'
import { bookingSchema } from '../schema/bookingSchema.js'
import { ZodError } from 'zod'

const router = express.Router()

router.post('/',async(req:Request, res:Response)=>{
    try {
        const authHeader = req.headers.authorization
        if(!authHeader){
            return res.status(401).json({
                message:'unauthenticated'
            })
        }

        const token = authHeader.split(" ")[1]
        if(!token){
            return res.status(401).json({
                message:'Missing Bearer token'
            })
        }

        const validatedData = bookingSchema.parse(req.body)
        const {carName, days, rentPerDay} = validatedData

        const day = Number(days)
        const rentperday = Number(rentPerDay)

        if (day > 365 || rentperday > 2000 || carName == "" || rentperday <= 0 || !carName || !days || !rentPerDay) {
            return res.status(400).json({
                message: 'invaild inputs'
            });
        }

        const totalCost = day*rentperday
        
        const booking = await prisma.bookings.create({
            data:{
                car_name:carName,
                days:day,
                rent_per_day:rentperday,
                user_id:(req as any).user.userId
            }
        })

        res.status(201).json({
            success:true,
            data:{
                message:"Booking created successfully",
                bookingId:booking.id,
                totalCost:totalCost
            }
        })
        
    } catch (error) {
        if(error instanceof ZodError){
            return res.status(400).json({
                message:'invalid inputs'
            })
        }
        console.error("Error in creating booking",error)
        res.status(500).json({
            message:'Internal server error'
        })
    }
})

router.get('/',async(req:Request,res:Response)=>{
    try {
        
    } catch (error) {
        console.error('Error in getting all booking',error)
        res.status(500).json({
            message:'Internal server error'
        })
    }
})

export default router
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
        console.error("Error in creating booking route \n",error)
        res.status(500).json({
            message:'Internal server error'
        })
    }
})

router.get('/',async(req:Request,res:Response)=>{
    try {

        const {bookingId, summary} = req.query

        if(bookingId && summary){
            return res.status(400).json({
                message:'invalid request'
            })
        }

        if(bookingId){

            const booking = await prisma.bookings.findFirst({where:{
                user_id:(req as any).user.userId,
                id:Number(bookingId)
            }})

            if(!booking){
            return res.status(404).json({
                message:'bookingId not found'
            })
        }

           res.status(200).json({
            success:true,
            data:{
                id: booking.id,
                car_name:booking.car_name,
                days: booking.days,
                rent_per_day: booking.rent_per_day,
                status: booking.status,
                totalCost:booking.rent_per_day*booking.days
            }
           })
        }
        if(summary){
            const bookings = await prisma.bookings.findMany({
                where:{
                    user_id:(req as any).user.userId,
                    status:{
                        in:['booked','completed']
                    }
                },
                select:{
                    days:true,
                    rent_per_day:true,
                }
            })

            const totalAmt = bookings.reduce((sum,booking)=>{
                return sum + (booking.days * booking.rent_per_day)
            },0)
            
            
            res.status(200).json({
                success:true,
                data:{
                    userId: (req as any).user.userId,
                    username: (req as any).user.username,
                    totalBookings:bookings.length,
                    totalAmountSpent:totalAmt

                }
            })
        }

        const bookings = await prisma.bookings.findMany({
            where:{
                user_id:(req as any).user.userId
            }
        })
        res.status(200).json({
            success:true,
            data:bookings
        })
        
    } catch (error) {
        console.error('Error in getting all booking route \n',error)
        res.status(500).json({
            message:'Internal server error'
        })
    }
})

router.put('/:bookingId',async(req:Request,res:Response)=>{
    try{

    
    const bookingId = req.query.bookingId

    if(bookingId !== (req as any).user.userId){
        return res.status(403).json({
            success:false,
            data:{
                message:'booking does not belong to user'
            }
        })
    }

    const bookings = await prisma.bookings.findFirst({
        where:{
            user_id:Number(bookingId)
        }
    })

    if(!bookings){
        return res.status(404).json({
            success:false,
            data:{
                message:'booking not found'

            }
        })
    }
    }catch(error){
        console.error('Error in put route \n',error)
        res.status(400).json({
            success:false,
            data:{
                message:'invalid inputs'
            }
        })
    }
    
})

export default router
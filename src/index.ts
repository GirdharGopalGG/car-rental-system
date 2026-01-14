import express, {Request,Response} from 'express'
import userRoutes from './route/users.js'
import bookingRoutes from './route/bookings.js'
import { middleware } from './middleware/authMiddleware.js'

const app = express()
const PORT = process.env.PORT || 3000 

app.use(express.json())

app.use('/auth',userRoutes)

app.use('/bookings',middleware,bookingRoutes)

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
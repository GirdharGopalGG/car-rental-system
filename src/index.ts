import express, {Request,Response} from 'express'
import userRoutes from './route/users.js'
import bookingRoutes from './route/bookings.js'

const app = express()
const PORT = process.env.PORT || 3000 

app.use(express.json())

app.use('/auth',userRoutes)
app.use('/bookings',bookingRoutes)

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
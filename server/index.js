import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import connectToDatabase from './db/db.js'
import dotenv from "dotenv";
import courseRouter from './routes/course.js'
import teacherRouter from './routes/teacher.js'
import studentRouter from './routes/student.js'
import userRouter from './routes/user.js'
import Admin from './models/Admin.js';




connectToDatabase();
dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.static('public/uploads'))
app.use('/api/auth', authRouter)
app.use('/api/course', courseRouter)
app.use("/api/teacher", teacherRouter);
app.use('/api/student',studentRouter)
app.use('/api/user',userRouter)
app.use('api/admin',Admin)



app.listen(4000,()=>{
    console.log(`server is running.....on port ${process.env.PORT}`)
})
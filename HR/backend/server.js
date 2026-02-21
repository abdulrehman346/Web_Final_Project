import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import dashboardRoute from './route/dashboardRoute.js';
import employeeRoutes from './route/employeeRoute.js';
import attendance from './route/attendanceRoute.js';
import authRoute from './route/authRoute.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json()); // To parse JSON bodies

// MongoDB Connection (Replace with your URI)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/hr_system')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// --- ROUTES ---
app.use('/api/auth', authRoute);
app.use('/api/dashboard', dashboardRoute);
app.use('/api/employees', employeeRoutes);
app.use('/api/attendance', attendance);

app.listen(5000, () => console.log("Server running on port 5000"));
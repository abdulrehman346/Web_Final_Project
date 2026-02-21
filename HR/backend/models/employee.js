import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    position: { type: String, required: true },
    department: { type: String, required: true },
    salary: { type: Number, required: true }
}, { timestamps: true }); // Automatically creates "createdAt" for "Recent Joinees"
export default mongoose.model('Employee', EmployeeSchema);
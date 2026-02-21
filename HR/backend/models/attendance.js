import mongoose from 'mongoose';
const AttendanceSchema = new mongoose.Schema({
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ['Present', 'Absent', 'Late'], default: 'Present' },
    checkInTime: String
});

export default mongoose.model('Attendance', AttendanceSchema);
import express from 'express';
const router = express.Router();
import Attendance from '../models/attendance.js';
import { auth } from '../middleware/auth.js';

// Mark Attendance - authenticated users
router.post('/', auth, async (req, res) => {
    try {
        const { employeeId, date, status } = req.body;
        // Check if attendance for this employee on this date already exists
        let record = await Attendance.findOne({ employeeId, date });
        
        if (record) {
            record.status = status; // Update existing
            await record.save();
        } else {
            record = new Attendance({ employeeId, date, status }); // Create new
            await record.save();
        }
        res.status(200).json(record);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get attendance for a specific date - authenticated users
router.get('/:date', auth, async (req, res) => {
    try {
        const records = await Attendance.find({ date: req.params.date });
        res.json(records);
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
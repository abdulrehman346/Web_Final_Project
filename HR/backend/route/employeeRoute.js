import express from 'express';
const router = express.Router();
import Employee from '../models/employee.js';
import Attendance from '../models/attendance.js';
import { auth, roleAuth } from '../middleware/auth.js';

// GET all employees - authenticated users
router.get('/', auth, async (req, res) => {
    try {
        const { search } = req.query;
        let filter = {};
        if (search) {
            const regex = new RegExp(search, 'i');
            filter = { $or: [
                { name: regex },
                { email: regex },
                { position: regex },
                { department: regex }
            ] };
        }
        const employees = await Employee.find(filter);
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new employee - admin only
router.post('/', auth, roleAuth(['admin']), async (req, res) => {
    const employee = new Employee(req.body);
    try {
        const newEmployee = await employee.save();
        res.status(201).json(newEmployee);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
// Get a single employee's details AND their attendance history - authenticated users
router.get('/:id/details', auth, async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        const attendance = await Attendance.find({ employeeId: req.params.id }).sort({ date: -1 });
        
        res.json({ employee, attendance });
    } catch (err) {
        res.status(500).json({ message: "Error fetching profile" });
    }
});

// PUT (Update) an employee - admin only
router.put('/:id', auth, roleAuth(['admin']), async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Returns the modified document rather than the original
        );
        res.json(updatedEmployee);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE an employee - admin only
router.delete('/:id', auth, roleAuth(['admin']), async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: "Employee deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
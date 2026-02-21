import express from 'express';
const router = express.Router();
import Employee from '../models/employee.js';
import { auth } from '../middleware/auth.js';
// Dashboard Stats Route

router.get('/stats', auth, async (req, res) => {
    try {
        const totalEmployees = await Employee.countDocuments();
        
        // Sum of all salaries
        const payroll = await Employee.aggregate([
            { $group: { _id: null, total: { $sum: "$salary" } } }
        ]);

        // List of departments
        const depts = await Employee.distinct("department");

        // 5 most recent employees
        const recentHires = await Employee.find().sort({ createdAt: -1 }).limit(5);

        res.json({
            count: totalEmployees,
            totalPayroll: payroll[0]?.total || 0,
            deptCount: depts.length,
            recentHires
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;

// Export payroll as CSV
function escapeCsv(val) {
    if (val == null) return '';
    return `"${String(val).replace(/"/g, '""')}"`;
}

router.get('/payroll.csv', auth, async (req, res) => {
    try {
        const employees = await Employee.find({}, 'name department salary').lean();
        const header = 'Name,Department,Salary\n';
        const rows = employees.map(e => `${escapeCsv(e.name)},${escapeCsv(e.department)},${e.salary}`).join('\n');
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="payroll.csv"');
        res.send(header + rows);
    } catch (err) {
        res.status(500).json({ message: 'Error generating CSV' });
    }
});
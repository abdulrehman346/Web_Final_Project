import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Attendance = () => {
    const [employees, setEmployees] = useState([]);
    const [attendanceData, setAttendanceData] = useState({}); // Stores { empId: status }
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    useEffect(() => {
        const fetchData = async () => {
            const empRes = await axios.get('http://localhost:5000/api/employees');
            const attRes = await axios.get(`http://localhost:5000/api/attendance/${today}`);
            
            setEmployees(empRes.data);
            
            // Map existing attendance to state
            const existingAtt = {};
            attRes.data.forEach(rec => { existingAtt[rec.employeeId] = rec.status; });
            setAttendanceData(existingAtt);
        };
        fetchData();
    }, [today]);

    const handleStatusChange = async (empId, status) => {
        try {
            await axios.post('http://localhost:5000/api/attendance', {
                employeeId: empId,
                date: today,
                status: status
            });
            setAttendanceData({ ...attendanceData, [empId]: status });
        } catch (err) {
            console.error("Error updating attendance", err);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Daily Attendance - {today}</h2>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#f4f4f4' }}>
                        <th>Employee Name</th>
                        <th>Department</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp._id}>
                            <td>{emp.name}</td>
                            <td>{emp.department}</td>
                            <td>
                                <select 
                                    value={attendanceData[emp._id] || 'Absent'} 
                                    onChange={(e) => handleStatusChange(emp._id, e.target.value)}
                                    style={selectStyle(attendanceData[emp._id])}
                                >
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                    <option value="Late">Late</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const selectStyle = (status) => ({
    padding: '5px',
    borderRadius: '4px',
    backgroundColor: status === 'Present' ? '#d4edda' : status === 'Late' ? '#fff3cd' : '#f8d7da'
});

export default Attendance;
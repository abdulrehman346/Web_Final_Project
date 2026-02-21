import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const EmployeeDetails = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/employees/${id}/details`)
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, [id]);

    if (!data) return <p>Loading...</p>;

    return (
        <div style={{ padding: '20px' }}>
            <div style={styles.profileCard}>
                <h2>{data.employee.name}</h2>
                <p><strong>Email:</strong> {data.employee.email}</p>
                <p><strong>Department:</strong> {data.employee.department}</p>
                <p><strong>Position:</strong> {data.employee.position}</p>
                <p><strong>Salary:</strong> ${data.employee.salary}</p>
            </div>

            <h3>Attendance History</h3>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#f4f4f4' }}>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {data.attendance.map(record => (
                        <tr key={record._id}>
                            <td>{record.date}</td>
                            <td style={{ color: record.status === 'Present' ? 'green' : 'red' }}>
                                {record.status}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const styles = {
    profileCard: { 
        padding: '20px', 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        backgroundColor: '#fff', 
        marginBottom: '30px' 
    }
};

export default EmployeeDetails;
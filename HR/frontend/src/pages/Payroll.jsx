import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Payroll = () => {
    const [employees, setEmployees] = useState([]);
    const [total, setTotal] = useState(0);
    const [average, setAverage] = useState(0);

    const fetchPayroll = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/employees');
            setEmployees(res.data);
            const sum = res.data.reduce((s, e) => s + (Number(e.salary) || 0), 0);
            setTotal(sum);
            setAverage(res.data.length ? Math.round(sum / res.data.length) : 0);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { fetchPayroll(); }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h2>Payroll</h2>
            <div style={{ marginBottom: '12px' }}>
                <button onClick={fetchPayroll} style={{ marginRight: '10px', padding: '8px 12px' }}>Refresh</button>
                <button onClick={() => window.open('http://localhost:5000/api/dashboard/payroll.csv')} style={{ padding: '8px 12px' }}>Export Payroll CSV</button>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={cardStyle}>
                    <h4>Total Payroll</h4>
                    <p style={numStyle}>${total}</p>
                </div>
                <div style={cardStyle}>
                    <h4>Average Salary</h4>
                    <p style={numStyle}>${average}</p>
                </div>
                <div style={cardStyle}>
                    <h4>Employees</h4>
                    <p style={numStyle}>{employees.length}</p>
                </div>
            </div>

            <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #ddd' }}>
                <h3>Payroll Breakdown</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f4f4f4' }}>
                            <th style={{ textAlign: 'left', padding: '8px' }}>Name</th>
                            <th style={{ textAlign: 'left', padding: '8px' }}>Department</th>
                            <th style={{ textAlign: 'right', padding: '8px' }}>Salary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(e => (
                            <tr key={e._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '8px' }}>{e.name}</td>
                                <td style={{ padding: '8px' }}>{e.department}</td>
                                <td style={{ padding: '8px', textAlign: 'right' }}>${e.salary}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const cardStyle = { padding: '16px', background: '#007bff', color: 'white', borderRadius: '8px', minWidth: '150px' };
const numStyle = { fontSize: '20px', fontWeight: 'bold' };

export default Payroll;

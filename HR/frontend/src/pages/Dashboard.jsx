import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [stats, setStats] = useState({ count: 0, totalPayroll: 0, deptCount: 0, recentHires: [] });

    const fetchStats = () => {
        axios.get('http://localhost:5000/api/dashboard/stats')
            .then(res => setStats(res.data))
            .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h2>HR Dashboard Overview</h2>
            
            <div style={{ marginBottom: '15px' }}>
                <button onClick={fetchStats} style={{ marginRight: '10px', padding: '8px 12px' }}>Refresh</button>
                <button onClick={() => window.open('http://localhost:5000/api/dashboard/payroll.csv')} style={{ padding: '8px 12px' }}>Export Payroll</button>
            </div>
            {/* STAT CARDS */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                <div style={cardStyle}>
                    <h3>Total Staff</h3>
                    <p style={numStyle}>{stats.count}</p>
                </div>
                <div style={cardStyle}>
                    <h3>Monthly Payroll</h3>
                    <p style={numStyle}>${stats.totalPayroll}</p>
                </div>
                <div style={cardStyle}>
                    <h3>Departments</h3>
                    <p style={numStyle}>{stats.deptCount}</p>
                </div>
            </div>

            {/* RECENT JOINEES LIST */}
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                <h3>Recent Joinees</h3>
                <ul>
                    {stats.recentHires.map(emp => (
                        <li key={emp._id}>{emp.name} - {emp.position} ({emp.department})</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

// Simple Styles
const cardStyle = { flex: 1, padding: '20px', background: '#007bff', color: 'white', borderRadius: '8px', textAlign: 'center' };
const numStyle = { fontSize: '24px', fontWeight: 'bold' };

export default Dashboard;
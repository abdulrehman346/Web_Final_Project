import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../src/stores/authStore';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.logo}>HR Management System</div>
            <ul style={styles.navLinks}>
                {isAuthenticated ? (
                    <>
                        <li><Link to="/" style={styles.link}>Dashboard</Link></li>
                        {user?.role === 'admin' && (
                            <>
                                <li><Link to="/employees" style={styles.link}>Employees</Link></li>
                                <li><Link to="/payroll" style={styles.link}>Payroll</Link></li>
                            </>
                        )}
                        <li><Link to="/attendance" style={styles.link}>Attendance</Link></li>
                        <li><span style={styles.userInfo}>Welcome, {user?.name}</span></li>
                        <li><button onClick={handleLogout} style={styles.logoutBtn}>Logout</button></li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login" style={styles.link}>Login</Link></li>
                        <li><Link to="/signup" style={styles.link}>Signup</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 40px',
        height: '70px',
        backgroundColor: '#2c3e50',
        color: 'white'
    },
    logo: { fontSize: '24px', fontWeight: 'bold' },
    navLinks: { display: 'flex', listStyle: 'none', gap: '20px', alignItems: 'center' },
    link: { color: 'white', textDecoration: 'none', fontSize: '18px' },
    userInfo: { color: 'white', fontSize: '16px' },
    logoutBtn: {
        backgroundColor: '#e74c3c',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px'
    }
};

export default Navbar;
import  { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import useAuthStore from '../stores/authStore';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', position: '', department: '', salary: '' });
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { user } = useAuthStore();

    // 1. Fetch Employees (Read)
    const fetchEmployees = async (query = '') => {
        try {
            const res = await axios.get('http://localhost:5000/api/employees', { params: query ? { search: query } : {} });
            setEmployees(res.data);
        } catch (err) {
            setError('Failed to fetch employees');
            console.error(err);
        }
    };

    useEffect(() => { fetchEmployees(); }, []);

    // 2. Handle Form Submission (Create & Update)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setSuccess('');

        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/employees/${editingId}`, formData);
                setSuccess('Employee updated successfully!');
                setEditingId(null);
            } else {
                await axios.post('http://localhost:5000/api/employees', formData);
                setSuccess('Employee created successfully!');
            }
            setFormData({ name: '', email: '', position: '', department: '', salary: '' });
            fetchEmployees();
        } catch (err) {
            if (err.response?.status === 403) {
                setError('Access denied. Admin privileges required.');
            } else {
                setError(err.response?.data?.message || 'Failed to save employee');
            }
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    // 3. Delete Employee
    const deleteEmployee = async (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            try {
                await axios.delete(`http://localhost:5000/api/employees/${id}`);
                setSuccess('Employee deleted successfully!');
                fetchEmployees();
            } catch (err) {
                setError('Failed to delete employee');
                console.error(err);
            }
        }
    };

    // 4. Set form for editing
    const handleEdit = (emp) => {
        setEditingId(emp._id);
        setFormData({ name: emp.name, email: emp.email, position: emp.position, department: emp.department, salary: emp.salary });
        setError('');
        setSuccess('');
    };

    // 5. Cancel editing
    const handleCancel = () => {
        setEditingId(null);
        setFormData({ name: '', email: '', position: '', department: '', salary: '' });
        setError('');
        setSuccess('');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Employee Management</h1>
                <p style={styles.subtitle}>Manage your organization's workforce</p>
            </div>

            {user?.role === 'admin' && (
                <div style={styles.formSection}>
                    <h2 style={styles.formTitle}>{editingId ? "Edit Employee" : "Add New Employee"}</h2>

                    {error && <div style={styles.error}>{error}</div>}
                    {success && <div style={styles.success}>{success}</div>}

                    {/* CRUD FORM */}
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <input
                                style={styles.input}
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                required
                                disabled={isLoading}
                            />
                            <input
                                style={styles.input}
                                placeholder="Email Address"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <input
                                style={styles.input}
                                placeholder="Position"
                                value={formData.position}
                                onChange={(e) => setFormData({...formData, position: e.target.value})}
                                required
                                disabled={isLoading}
                            />
                            <input
                                style={styles.input}
                                placeholder="Department"
                                value={formData.department}
                                onChange={(e) => setFormData({...formData, department: e.target.value})}
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <input
                                style={styles.input}
                                placeholder="Salary"
                                type="number"
                                value={formData.salary}
                                onChange={(e) => setFormData({...formData, salary: e.target.value})}
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <div style={styles.buttonGroup}>
                            <button type="submit" style={styles.button} disabled={isLoading}>
                                {isLoading ? 'Saving...' : (editingId ? "Update Employee" : "Add Employee")}
                            </button>
                            {editingId && (
                                <button type="button" onClick={handleCancel} style={styles.cancelButton} disabled={isLoading}>
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            )}

            <hr style={styles.divider} />

            {/* SEARCH */}
            <div style={styles.searchSection}>
                <h3 style={styles.searchTitle}>Employee Directory</h3>
                <div style={styles.searchControls}>
                    <input
                        placeholder="Search employees by name, email, position, or department..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={styles.searchInput}
                    />
                    <button onClick={() => fetchEmployees(search)} style={styles.searchButton}>Search</button>
                    <button onClick={() => { setSearch(''); fetchEmployees(); }} style={styles.clearButton}>Clear</button>
                </div>
            </div>

            {/* EMPLOYEE TABLE */}
            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.tableHeader}>
                            <th style={styles.tableHeaderCell}>Name</th>
                            <th style={styles.tableHeaderCell}>Position</th>
                            <th style={styles.tableHeaderCell}>Department</th>
                            <th style={styles.tableHeaderCell}>Salary</th>
                            {user?.role === 'admin' && <th style={styles.tableHeaderCell}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp._id} style={styles.tableRow}>
                                <td style={styles.tableCell}>
                                    <Link to={`/employee/${emp._id}`} style={styles.employeeLink}>
                                        {emp.name}
                                    </Link>
                                </td>
                                <td style={styles.tableCell}>{emp.position}</td>
                                <td style={styles.tableCell}>{emp.department}</td>
                                <td style={styles.tableCell}>${emp.salary?.toLocaleString()}</td>
                                {user?.role === 'admin' && (
                                    <td style={styles.tableCell}>
                                        <button onClick={() => handleEdit(emp)} style={styles.editBtn}>Edit</button>
                                        <button onClick={() => deleteEmployee(emp._id)} style={styles.delBtn}>Delete</button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {employees.length === 0 && (
                    <div style={styles.emptyState}>
                        <p>No employees found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    },
    header: {
        textAlign: 'center',
        marginBottom: '30px'
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '10px'
    },
    subtitle: {
        color: '#64748b',
        fontSize: '1.1rem'
    },
    formSection: {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '16px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        marginBottom: '30px'
    },
    formTitle: {
        fontSize: '1.5rem',
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: '20px'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    },
    inputGroup: {
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap'
    },
    input: {
        flex: '1',
        minWidth: '200px',
        padding: '12px 16px',
        border: '2px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '1rem',
        color: '#1e293b',
        backgroundColor: 'white',
        transition: 'all 0.2s ease',
        outline: 'none'
    },
    buttonGroup: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
    },
    button: {
        padding: '12px 24px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        outline: 'none'
    },
    cancelButton: {
        padding: '12px 24px',
        backgroundColor: '#6b7280',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        outline: 'none'
    },
    error: {
        padding: '12px 16px',
        backgroundColor: '#fef2f2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        color: '#dc2626',
        fontSize: '0.875rem',
        marginBottom: '20px'
    },
    success: {
        padding: '12px 16px',
        backgroundColor: '#f0fdf4',
        border: '1px solid #bbf7d0',
        borderRadius: '8px',
        color: '#166534',
        fontSize: '0.875rem',
        marginBottom: '20px'
    },
    divider: {
        border: 'none',
        borderTop: '1px solid #e2e8f0',
        margin: '30px 0'
    },
    searchSection: {
        marginBottom: '20px'
    },
    searchTitle: {
        fontSize: '1.5rem',
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: '15px'
    },
    searchControls: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        alignItems: 'center'
    },
    searchInput: {
        flex: '1',
        minWidth: '300px',
        padding: '10px 16px',
        border: '2px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '1rem',
        outline: 'none'
    },
    searchButton: {
        padding: '10px 20px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
    },
    clearButton: {
        padding: '10px 20px',
        backgroundColor: '#6b7280',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
    },
    tableContainer: {
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse'
    },
    tableHeader: {
        backgroundColor: '#f8fafc'
    },
    tableHeaderCell: {
        padding: '16px',
        textAlign: 'left',
        fontWeight: '600',
        color: '#374151',
        borderBottom: '2px solid #e2e8f0'
    },
    tableRow: {
        borderBottom: '1px solid #e2e8f0',
        transition: 'background-color 0.2s ease'
    },
    tableCell: {
        padding: '16px',
        verticalAlign: 'middle'
    },
    employeeLink: {
        fontWeight: '600',
        textDecoration: 'none',
        color: '#3b82f6',
        transition: 'color 0.2s ease'
    },
    editBtn: {
        marginRight: '8px',
        padding: '6px 12px',
        backgroundColor: '#f59e0b',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '0.875rem',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
    },
    delBtn: {
        padding: '6px 12px',
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '0.875rem',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
    },
    emptyState: {
        textAlign: 'center',
        padding: '40px',
        color: '#64748b',
        fontSize: '1.1rem'
    }
};

export default EmployeeList;
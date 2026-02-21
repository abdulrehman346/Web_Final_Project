import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../stores/authStore';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('employee');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const signup = useAuthStore(state => state.signup);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const result = await signup(name, email, password, role);
        setIsLoading(false);

        if (result.success) {
            navigate('/login');
        } else {
            setError(result.error);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.leftPanel}>
                <div style={styles.overlay}>
                    <h1 style={styles.welcomeTitle}>Join Our Team!</h1>
                    <p style={styles.welcomeText}>
                        Create your account and start managing HR operations efficiently with our comprehensive system.
                    </p>
                    <div style={styles.features}>
                        <div style={styles.feature}>
                            <span style={styles.checkmark}>✓</span>
                            Easy employee management
                        </div>
                        <div style={styles.feature}>
                            <span style={styles.checkmark}>✓</span>
                            Automated attendance tracking
                        </div>
                        <div style={styles.feature}>
                            <span style={styles.checkmark}>✓</span>
                            Streamlined payroll processing
                        </div>
                    </div>
                </div>
            </div>

            <div style={styles.rightPanel}>
                <div style={styles.formContainer}>
                    <div style={styles.header}>
                        <h2 style={styles.title}>Create Account</h2>
                        <p style={styles.subtitle}>Fill in your information to get started</p>
                    </div>

                    <form style={styles.form} onSubmit={handleSubmit}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label} htmlFor="name">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                style={styles.input}
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label} htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                style={styles.input}
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label} htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                style={styles.input}
                                placeholder="Create a strong password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label} htmlFor="role">Role</label>
                            <select
                                id="role"
                                name="role"
                                style={styles.select}
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                disabled={isLoading}
                            >
                                <option value="employee">Employee</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>

                        {error && (
                            <div style={styles.error}>
                                <span style={styles.errorIcon}>⚠️</span>
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            style={{
                                ...styles.button,
                                ...(isLoading ? styles.buttonDisabled : {})
                            }}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div style={styles.footer}>
                        <p style={styles.footerText}>
                            Already have an account?{' '}
                            <Link to="/login" style={styles.link}>
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    },
    leftPanel: {
        flex: 1,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px'
    },
    overlay: {
        color: 'white',
        textAlign: 'center',
        maxWidth: '400px'
    },
    welcomeTitle: {
        fontSize: '2.5rem',
        fontWeight: '700',
        marginBottom: '1rem',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    welcomeText: {
        fontSize: '1.1rem',
        lineHeight: '1.6',
        marginBottom: '2rem',
        opacity: '0.9'
    },
    features: {
        textAlign: 'left'
    },
    feature: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '1rem',
        fontSize: '1rem'
    },
    checkmark: {
        color: '#4ade80',
        fontSize: '1.2rem',
        marginRight: '0.75rem',
        fontWeight: 'bold'
    },
    rightPanel: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        backgroundColor: '#f8fafc'
    },
    formContainer: {
        backgroundColor: 'white',
        padding: '3rem',
        borderRadius: '16px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        width: '100%',
        maxWidth: '400px'
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem'
    },
    title: {
        fontSize: '2rem',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '0.5rem'
    },
    subtitle: {
        color: '#64748b',
        fontSize: '1rem'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column'
    },
    label: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#374151',
        marginBottom: '0.5rem'
    },
    input: {
        padding: '0.875rem 1rem',
        border: '2px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '1rem',
        color: '#1e293b',
        backgroundColor: 'white',
        transition: 'all 0.2s ease',
        outline: 'none'
    },
    select: {
        padding: '0.875rem 1rem',
        border: '2px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '1rem',
        color: '#1e293b',
        backgroundColor: 'white',
        transition: 'all 0.2s ease',
        outline: 'none',
        cursor: 'pointer'
    },
    error: {
        display: 'flex',
        alignItems: 'center',
        padding: '0.75rem 1rem',
        backgroundColor: '#fef2f2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        color: '#dc2626',
        fontSize: '0.875rem'
    },
    errorIcon: {
        marginRight: '0.5rem'
    },
    button: {
        padding: '0.875rem 1.5rem',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        outline: 'none',
        marginTop: '0.5rem'
    },
    buttonDisabled: {
        backgroundColor: '#9ca3af',
        cursor: 'not-allowed'
    },
    footer: {
        textAlign: 'center',
        marginTop: '2rem',
        paddingTop: '2rem',
        borderTop: '1px solid #e2e8f0'
    },
    footerText: {
        color: '#64748b',
        fontSize: '0.875rem'
    },
    link: {
        color: '#3b82f6',
        textDecoration: 'none',
        fontWeight: '600',
        transition: 'color 0.2s ease'
    }
};

export default Signup;
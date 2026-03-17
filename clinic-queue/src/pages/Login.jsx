import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !password) {
            setError('Please enter both username and password');
            setLoading(false);
            return;
        }

        try {
            const res = await login(email, password);

            if (res.success) {
                const user = JSON.parse(localStorage.getItem('user'));

                if (user.role === 'admin') {
                    navigate('/dashboard');
                } else if (user.role === 'patient') {
                    navigate('/patient-dashboard');
                } else if (user.role === 'doctor') {
                    navigate('/doctor-dashboard');
                } else if (user.role === 'receptionist') {
                    navigate('/reception-dashboard');
                }
 } 
    else {
                setError(res.message || 'Login failed. Please try again.');
            }
        } catch (err) {
            setError('Login Error Occurs');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
            <center><form onSubmit={handleSubmit}>
                <h3>Login Form</h3>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Email</label>&nbsp;&nbsp;
                    <input type="text" id="username" placeholder="Enter Username" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div><br />
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>&nbsp;&nbsp;
                    <input type="password" id="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div><br />
                <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Logging in...' : 'Submit'}</button>
            </form></center>
        </div>
    );
}
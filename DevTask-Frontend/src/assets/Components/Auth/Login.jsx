import React, { useState } from 'react';
import { useNavigate ,Link} from 'react-router-dom';
import { loginUser } from '../../../api/authAPI';
import './Login.css';
import { useDispatch } from 'react-redux';
import { setUser } from '../../../redux/authSlice';
import { getCurrentUser } from '../../../api/authAPI';
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const data = await loginUser({
                email,
                password
            });
            console.log("Login successful:", data);
            const userData = await getCurrentUser();
            dispatch(setUser(userData.user));
            navigate('/');
        }
        catch (error) {
            setError(error.response?.data?.message || "Login failed. Please try again.");
        }
        finally {
            setLoading(false);
        }
    };
    return (
        <div className="auth-page">
    <div className="auth-card">

        <div className="auth-brand">
            <h1>DevTask</h1>
            <p>Plan • Track • Complete</p>
        </div>

        <div className="auth-heading">
            <h2>Welcome back!</h2>
            <p>Let's get things done.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
            {error && <p className="auth-error">{error}</p>}
            <div className="auth-input">
                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className="auth-input">
                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
            </button>
        </form>

        <p className="auth-switch">
            Don't have an account? <Link to="/signup">Sign up</Link>
        </p>

    </div>
</div>
    );
};

export default Login;
import React, { useState } from 'react';
import './Signup.css';
import { signupUser } from '../../../api/authAPI';
import { useNavigate , Link} from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../../redux/authSlice';
import { getCurrentUser } from '../../../api/authAPI';


const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
    setLoading(true);
    try {
            const data = await signupUser({
                name,
                email,
                password
            });
            console.log("Signup successful:", data);
            const userData = await getCurrentUser();
dispatch(setUser(userData.user));
            navigate('/');
        }
        catch (error) {
            setError(error.response?.data?.message || "Signup failed. Please try again.");
        }
        finally {
            setLoading(false);
        }
    };
    const navigate = useNavigate();
    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-brand">
                    <h1>DevTask</h1>
                    <p>Plan • Track • Complete</p>
                </div>

                <div className="auth-heading">
                    <h2>Create your account</h2>
                    <p>A better way to manage your work starts here.</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <p className="auth-error">{error}</p>}
                    <div className="auth-input">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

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
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                        />
                    </div>

                    <div className="auth-input">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
};

export default Signup;

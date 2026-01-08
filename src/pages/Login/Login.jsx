import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ email, password, role, rememberMe });
        // Redirect to Agreement Selection page
        navigate('/agreement');
    };

    return (
        <div className="login-container">
            {/* Left Side (Image) - Becomes background on mobile */}
            <div className="login-image-section">

            </div>

            {/* Right Side (Form) */}
            <div className="login-form-section">
                <div className="login-card">
                    <div className="logo-container">
                        <img src="/logo.png" alt="Secure Legal Access" className="login-logo" />
                    </div>
                    <h2 className="login-title">Secure Legal Access</h2>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label htmlFor="email">Email or Registered Mobile Number</label>
                            <div className="input-with-icon">
                                <span className="icon">👤</span>
                                <input
                                    type="text"
                                    id="email"
                                    placeholder="john.doe@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <div className="input-with-icon">
                                <span className="icon">🔒</span>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="........"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* <div className="form-group">
                            <label htmlFor="role">Your Role</label>
                            <div className="input-with-icon">
                                <span className="icon">👤</span>
                                <select
                                    id="role"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="" disabled>Select your role</option>
                                    <option value="Consultant">Consultant</option>
                                    <option value="Admin">Admin</option>
                                    <option value="User">User</option>
                                </select>
                            </div>
                        </div> */}

                        <div className="form-options">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                Remember Me
                            </label>
                            <a href="#" className="forgot-password">Forgot Password?</a>
                        </div>

                        <button type="submit" className="login-button">Login</button>
                    </form>
                    
                    <div className="security-footer">
                        <span className="shield-icon">🛡️</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

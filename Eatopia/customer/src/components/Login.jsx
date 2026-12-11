// customer/src/components/Login.jsx
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { FaUserShield, FaEye, FaEyeSlash, FaTimes } from 'react-icons/fa';
import '../styles/Login.css';

const Login = ({ onClose }) => {
    const { login, logout } = useAuth();
    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
        userType: 'admin'
    });
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoggingIn(true);

        try {
            const response = await login({
                email: loginData.email,
                password: loginData.password
            });

            toast.success(response.message || 'Login successful!');
            onClose();

            // Redirect based on user role
            const { user } = response;
            if (user.role === 'admin') {
                window.location.href = 'http://localhost:5173/';
            } else if (user.role === 'college') {
                window.location.href = 'http://localhost:5174/';
            } else if (user.role === 'customer') {
                toast.success('Welcome to Eatopia!');
            } else {
                toast.error('Access denied for this account type.');
                await logout();
            }

        } catch (error) {
            console.error('Login error:', error);
            let errorMessage = 'An unknown error occurred during login.';

            if (error.response) {
                errorMessage = error.response.data.message || 'Invalid credentials.';
            } else if (error.request) {
                errorMessage = 'No response from server. Please check your network connection.';
            } else {
                errorMessage = error.message;
            }
            toast.error(errorMessage);
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="login-popup-overlay">
            <div className="login-popup">
                <div className="login-header">
                    <div className="login-icon">
                        <FaUserShield size={24} />
                    </div>
                    <h2>Admin Login</h2>
                    <button className="close-button" onClick={onClose}>
                        <FaTimes />
                    </button>
                </div>
                
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email:</label>
                        <input
                            type="email"
                            name="email"
                            value={loginData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your email"
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Password:</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={loginData.password}
                                onChange={handleInputChange}
                                required
                                placeholder="Enter your password"
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <label>User Type:</label>
                        <select
                            name="userType"
                            value={loginData.userType}
                            onChange={handleInputChange}
                        >
                            <option value="admin">System Admin</option>
                            <option value="collegeAdmin">College Admin</option>
                        </select>
                    </div>
                    
                    <div className="button-group">
                        <button 
                            type="submit" 
                            className="login-button" 
                            disabled={isLoggingIn}
                        >
                            {isLoggingIn ? "Logging In..." : "Login"}
                        </button>
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
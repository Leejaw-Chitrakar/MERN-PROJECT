import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';
import './Pages.css';

const SignUp = () => {
    const [credentials, setCredentials] = useState({ name: "", email: "", password: "", userType: "user", secrectKey: "" });
    const navigate = useNavigate();

    const handleClick = async (e) => {
        e.preventDefault();
        if (credentials.userType === "admin" && credentials.secrectKey !== "12345") {
            alert("Secret Key is invalid for admin !!");
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/auth/createuser`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name: credentials.name, email: credentials.email, password: credentials.password, userType: credentials.userType }),
            });
            const json = await response.json();
            console.log("signUp registered", json);

            if (json.success) {
                localStorage.setItem('accessToken', json.authtoken);
                // Reset and redirect
                setCredentials({ name: "", email: "", password: "", userType: "user", secrectKey: "" });
                navigate('/login');
            }
            else {
                alert("Invalid password or user exists..");
            }
        } catch (error) {
            console.error(error);
            alert("Signup failed due to server error");
        }
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Create Account</h2>
                <p className="auth-subtitle">Join us and explore the latest trends</p>

                <form onSubmit={handleClick}>
                    <div className="form-group">
                        <div className="radio-group">
                            <label className="radio-option">
                                <input
                                    type="radio"
                                    name='userType'
                                    value="user"
                                    checked={credentials.userType === "user"}
                                    onChange={onChange}
                                />
                                <span className="radio-content">User</span>
                            </label>
                            <label className="radio-option">
                                <input
                                    type="radio"
                                    name='userType'
                                    value="admin"
                                    checked={credentials.userType === "admin"}
                                    onChange={onChange}
                                />
                                <span className="radio-content">Admin</span>
                            </label>
                        </div>
                    </div>

                    {credentials.userType === "admin" && (
                        <div className="form-group">
                            <label>Secret Key</label>
                            <input
                                type="text"
                                className="auth-input"
                                name="secrectKey"
                                placeholder="Enter Admin Secret Key"
                                value={credentials.secrectKey}
                                onChange={onChange}
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            className="auth-input"
                            name="name"
                            id="name"
                            placeholder="Enter your name"
                            value={credentials.name}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            className="auth-input"
                            name="email"
                            id="email"
                            placeholder="Enter your email"
                            value={credentials.email}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            className="auth-input"
                            name="password"
                            id="password"
                            placeholder="Create a password"
                            value={credentials.password}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <button type="submit" className="auth-btn">Sign Up</button>
                </form>

                <div className="auth-link">
                    Already have an account? <Link to="/login">Login</Link>
                </div>
            </div>
        </div>
    )
}

export default SignUp

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate
import axios from 'axios';

const LoginPage = () => {
    const navigate = useNavigate();  // Use navigate for redirection

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'Guest'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post('http://localhost:5000/api/login', formData);

            if (response.data.success) {
                alert(response.data.message);

                const userRole = response.data.role;
                if (userRole === 'Staff') {
                    navigate('/staff-dashboard');
                } else if (userRole === 'Admin') {
                    navigate('/admin-dashboard');  // Redirect admins to the admin dashboard
                } else {
                    navigate('/menu');  // Redirect guests to the menu
                }
                
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="outer-container">
            <div className="login-container">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Email ID:</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Password:</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Role:</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="Guest">Guest</option>
                            <option value="Admin">Admin</option>
                            <option value="Staff">Staff</option>
                        </select>
                    </div>

                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;

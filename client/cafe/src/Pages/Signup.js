import React, { useState } from 'react';
import axios from 'axios'; //   Axios for API calls
import '../styles/Signup.css';

const SignupPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'customer', // Default role is 'customer'
        employee_id: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/signup', formData);

            alert('Signup successful!');
        } catch (error) {
            console.error('Signup error:', error);
            alert('Error during signup. Please try again.');
        }
    };

    return (
        <div className="signup-container">
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                {/* Role Dropdown */}
                <select
    name="role"
    value={formData.role}
    onChange={handleChange}
    required
>
    <option value="Guest">Customer/Guest</option>  
    <option value="Staff">Staff</option>
    <option value="Admin">Admin</option>
</select>


                {/* Employee ID (Visible only for Staff & Admin) */}
                {(formData.role === 'staff' || formData.role === 'admin') && (
                    <input
                        type="text"
                        name="employee_id"
                        placeholder="Employee ID"
                        value={formData.employee_id}
                        onChange={handleChange}
                        required
                    />
                )}

                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
};

export default SignupPage;

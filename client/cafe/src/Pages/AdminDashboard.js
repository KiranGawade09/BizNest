import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();

    // Logout Function
    const handleLogout = () => {
        // Clear auth tokens or session data if stored
        alert('Logged out successfully!');
        navigate('/');
    };

    return (
        <div className="admin-dashboard-container">
            {/* Sidebar Section */}
            <div className="sidebar">
                <h2>Admin Panel</h2>
                <nav>
                    <ul>
                        <li><Link to="/admin-dashboard/system-data">System Data</Link></li>
                        <li><Link to="/admin-dashboard/manage-menu">Manage Menu Items</Link></li>
                        <li><Link to="/admin-dashboard/manage-staff">Manage Staff</Link></li>
                        <li><Link to="/admin-dashboard/sales-report">Sales Report</Link></li>
                    </ul>
                </nav>

                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>

            {/* Main Content Section */}
            <div className="admin-content">
                <h1>Welcome, Admin!</h1>
                <p>Select an option from the sidebar to manage the system.</p>

                {/* Outlet for Rendering Nested Routes */}
                <Outlet />
            </div>
        </div>
    );
};

export default AdminDashboard;

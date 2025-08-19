import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import LoginPage from './Pages/LoginPage';
import Signup from './Pages/Signup';
import Navbar from './components/Navbar';
import MenuItem from './components/MenuItem';
import StaffDashboard from './Pages/StaffDashboard';  
import Checkout from './Pages/Checkout';
import AdminDashboard from './Pages/AdminDashboard';
import SystemData from './components/SystemData';
import ManageMenu from './components/ManageMenu';
import ManageStaff from './components/ManageStaff';
import SalesReport from './components/SalesReport';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/menu" element={<MenuItem />} />
          <Route path="/staff-dashboard" element={<StaffDashboard />} /> 
          
          {/* Admin Dashboard with Nested Routes */}
          <Route path="/admin-dashboard" element={<AdminDashboard />}>
            <Route path="system-data" element={<SystemData />} />
            <Route path="manage-menu" element={<ManageMenu />} />
            <Route path="manage-staff" element={<ManageStaff />} />
            <Route path="sales-report" element={<SalesReport />} />
          </Route>

          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

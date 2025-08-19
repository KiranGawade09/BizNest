import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/StaffDashboard.css';

const StaffDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [statusOptions] = useState(['Pending', 'In Progress', 'Ready']);

    // Fetch data on component mount
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/staff-dashboard');
                setOrders(response.data);
            } catch (error) {
                console.error('Error fetching orders:', error);
            }
        };

        fetchOrders();

        // WebSocket Implementation
        const socket = new WebSocket('ws://localhost:5000');

        socket.onmessage = (event) => {
            const updatedOrder = JSON.parse(event.data);
            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order.id === updatedOrder.order_id
                        ? { ...order, order_status: updatedOrder.status }
                        : order
                )
            );
        };

        socket.onopen = () => console.log('WebSocket connected');
        socket.onerror = (error) => console.error('WebSocket error:', error);
        socket.onclose = () => console.log('WebSocket disconnected');

        // Clean up WebSocket on component unmount
        return () => socket.close();

    }, []);

    // Handle Order Status Update
    const handleStatusChange = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/update-order-status/${id}`, { status: newStatus });
            alert('Order status updated successfully!');
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    return (
        <div className="dashboard-container">
            <h1>Staff Dashboard</h1>
            <table className="dashboard-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer Name</th>
                        <th>Items</th>
                        <th>Order Status</th>
                        {/* <th>Action</th> */}
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.customer_name}</td>
                            <td>{order.items}</td>
                            {/* <td>{order.order_status}</td> */}
                            <td>
                                <select
                                    value={order.order_status}
                                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                >
                                    {statusOptions.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StaffDashboard;

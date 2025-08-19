// ManageMenu.js
import React from 'react';
import '../styles/ManageMenu.css';


// Correct Default Export
export default function ManageMenu() {
    return (
        <div>
            <div className="manage-menu-container">
            <h2>Manage Menu</h2>
            <button>Add Item</button>
            <button>Update Item</button>
            <button>Delete Item</button>
        </div>
        </div>
    );
}


import React, { useState } from 'react';
import './Dashboard.css';

import { Link } from 'react-router-dom';

function Dashboard() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [contactsMenuOpen, setContactsMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false); // 👈 NEW

  return (
    <div className="dashboard-container">
      <aside className="sidebar">

        <nav>
          <a href="#">Home</a>
          <div className="sidebar-menu" onClick={() => setUserMenuOpen(!userMenuOpen)}>
            <span style={{ marginRight: 8 }}></span> User Management
          </div>
          {userMenuOpen && (
            <div className="sidebar-submenu">
              <a href="#">Users</a>
              <a href="#">Roles</a>
            </div>
          )}
          <div className="sidebar-menu" onClick={() => setContactsMenuOpen(!contactsMenuOpen)}>
            <span style={{ marginRight: 8 }}></span> Contacts
          </div>
          {contactsMenuOpen && (
            <div className="sidebar-submenu">
              <a href="#">Suppliers</a>
              <a href="#">Customers</a>
              <a href="#">Customer Groups</a>
              <a href="#">📍Map</a>
            </div>
          )}
          <div className="sidebar-menu" onClick={() => setProductsMenuOpen(!productsMenuOpen)}>
            <span style={{ marginRight: 8 }}></span> Products
          </div>
          {productsMenuOpen && (
            <div className="sidebar-submenu">
              <a href="#">List Products</a>
              <Link to="/add-product">Add Product</Link>

              <Link to="/Update-Price">Update Price</Link>
              <a href="#">Print Labels</a>
              <a href="#">Variations</a>
              <Link to="Import-Products">Import Products</Link>
              <a href="#">Import Opening Stock</a>
              <a href="#">Selling Price Group</a>
              <a href="#">Units</a>
              <a href="#">Categories</a>
              <a href="#">Brands</a>
              <a href="#">Warranties</a>
            </div>
          )}
          <a href="#">Purchases</a>
          <a href="#">Sell</a>
          <a href="#">Stock Transfers</a>
          <a href="#">Expenses</a>
          <a href="#">Reports</a>
          <a href="#">Notification Templates</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <h1>Welcome Librairie Atlas,</h1>
          <div>
            <input type="text" placeholder="Select location" />
            <button>Filter by date</button>
          </div>
        </header>

        <div className="cards">
          {/* Cards ici */}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

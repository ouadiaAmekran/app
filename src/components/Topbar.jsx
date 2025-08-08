import React from 'react';
import './Topbar.css';
import { FaPlus, FaTh, FaCalculator, FaCamera, FaBell, FaCalendarAlt } from 'react-icons/fa';

function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <h2>📚 مكتبة الأطلس <span className="online-dot"></span></h2>
        <button className="menu-toggle">☰</button>
      </div>

      <div className="topbar-right">
        <button className="icon-button"><FaPlus /></button>
        <button className="icon-button"><FaTh /></button>
        <button className="icon-button">POS</button>
        <button className="icon-button"><FaCalculator /></button>
        <button className="icon-button">28/07/2025</button>
        <button className="icon-button"><FaCamera /></button>
        <button className="icon-button"><FaBell /></button>
        <div className="user-profile">Librairie Atlas ▾</div>
      </div>
    </div>
  );
}

export default Topbar;

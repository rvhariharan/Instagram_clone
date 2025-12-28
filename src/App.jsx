import React from 'react';
import './App.css';

// 1. Capitalize the component name
const Instagram = () => {
  return (
    <div className='screen'>
      <h2 className="logo">Instagram</h2>
      
      {/* List of menu items with icons */}
      <div className="menu-item">
        <i className="fa-solid fa-house"></i>
        <span>Home</span>
      </div>

      <div className="menu-item">
        <i className="fa-solid fa-magnifying-glass"></i>
        <span>Search</span>
      </div>

      <div className="menu-item">
        <i className="fa-regular fa-compass"></i>
        <span>Explore</span>
      </div>

      <div className="menu-item">
        <i className="fa-solid fa-clapperboard"></i>
        <span>Reels</span>
      </div>

      <div className="menu-item">
        <i className="fa-regular fa-paper-plane"></i>
        <span>Messages</span>
      </div>

      <div className="menu-item">
        <i className="fa-regular fa-heart"></i>
        <span>Notifications</span>
      </div>

      <div className="menu-item">
        <i className="fa-regular fa-square-plus"></i>
        <span>Create</span>
      </div>

      <div className="menu-item">
        <i className="fa-solid fa-circle-user"></i>
        <span>Profile</span>
      </div>


      <div>
      <div className="menu-item-next">
        <i class="fa-solid fa-bars"></i>
        <span>More</span>
      </div>
            <div className="menu-item-next">
        <i class="fa-solid fa-boxes-stacked"></i>
        <span>Also for Mata</span>
      </div>
      </div>
    </div>
  );
};

export default Instagram;
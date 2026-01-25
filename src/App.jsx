import React from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import Feed from './components/Feed/Feed';

const Instagram = () => {
  return (
    <div className='screen'>
      <Sidebar />
      <div className="main-content">
        <Feed />
      </div>
    </div>
  );
};

export default Instagram;
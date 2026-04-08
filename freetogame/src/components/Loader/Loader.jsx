import React from 'react';
import './Loader.css';

const Loader = ({ fullScreen = false }) => {
  return (
    <div className={`loader-container ${fullScreen ? 'full-screen' : ''}`}>
      <div className="hexagon-loader">
        <div className="hex"></div>
        <div className="hex"></div>
        <div className="hex"></div>
      </div>
      <p className="loader-text text-gradient">LOADING SYSTEM...</p>
    </div>
  );
};

export default Loader;

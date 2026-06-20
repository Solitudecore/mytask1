import React from "react";
import logo from '../logo.svg';

export default function Main() {
  return (
    <div className="home">
      <div className="title">
   <img src={logo} alt="image" className="logo" />
        <span className="text">reactstrap</span>
      </div>

      <span className="subtitle">
          Responsive Sidebar Template
        </span>
    </div>
  );
}
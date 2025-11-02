import React from "react";
import { Link } from "react-router-dom";
import { FaRunning, FaPlusCircle, FaChartLine } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm fixed-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-success" to="/">
          FitTrack
        </Link>
        <div className="d-flex gap-3">
            <Link className="btn btn-outline-success nav-btn" to="/login">
            <FaRunning /> Login
          </Link>
          <Link className="btn btn-outline-success nav-btn" to="/signup">
            <FaRunning /> SignUp
          </Link>
          <Link className="btn btn-outline-success nav-btn" to="/">
            <FaRunning /> Dashboard
          </Link>
          <Link className="btn btn-outline-success nav-btn" to="/log">
            <FaPlusCircle /> Add Activity
          </Link>
          <Link className="btn btn-outline-success nav-btn" to="/progress">
            <FaChartLine /> ProgressChart
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

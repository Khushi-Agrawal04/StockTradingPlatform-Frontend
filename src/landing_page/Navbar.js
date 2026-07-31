import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsDropdownOpen(false);
        window.location.href = "/login";
    };

    const handleDashboardClick = (e) => {
        e.preventDefault();
        if (user) {
            const dashboardUrl = `http://localhost:3001/?user=${encodeURIComponent(user.username || "")}&email=${encodeURIComponent(user.email || "")}`;
            window.location.href = dashboardUrl;
        } else {
            navigate('/login');
        }
    };

    return (
        <nav className="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: "#FFF" }}>
            <div className="container p-2">
                <Link className="navbar-brand" to="/">
                    <img src='media/images/logo.svg' alt='Logo' style={{ width: "25%" }} />
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/signup">Signup</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link active" to="/about">About</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link active" to="/product">Product</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link active" to="/pricing">Pricing</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link active" to="/support">Support</Link>
                        </li>

                        {/* Profile Avatar / Icon with Dropdown */}
                        <li className="nav-item ms-3 position-relative" ref={dropdownRef}>
                            <button
                                className="btn btn-link nav-link p-0 border-0 text-dark"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                style={{ textDecoration: "none" }}
                                aria-label="User Profile"
                            >
                                {user ? (
                                    <div
                                        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
                                        style={{ width: "36px", height: "36px", fontSize: "16px" }}
                                    >
                                        {user.username ? user.username.charAt(0).toUpperCase() : "U"}
                                    </div>
                                ) : (
                                    <i className="fa-solid fa-user fs-5 text-secondary"></i>
                                )}
                            </button>

                            {isDropdownOpen && (
                                <div
                                    className="dropdown-menu show shadow border rounded py-1"
                                    style={{
                                        position: "absolute",
                                        right: 0,
                                        top: "45px",
                                        minWidth: "150px",
                                        zIndex: 1050,
                                        backgroundColor: "#fff"
                                    }}
                                >
                                    {user ? (
                                        <div>
                                            <a
                                                href="http://localhost:3001"
                                                className="dropdown-item py-2 fw-semibold"
                                                style={{ color: "#0d6efd" }}
                                                onClick={handleDashboardClick}
                                            >
                                                <i className="fa-solid fa-chart-line me-2"></i> Dashboard
                                            </a>
                                            <button
                                                onClick={handleLogout}
                                                className="dropdown-item py-2 fw-semibold text-danger"
                                            >
                                                <i className="fa-solid fa-right-from-bracket me-2"></i> Logout
                                            </button>
                                        </div>
                                    ) : (
                                        <div>
                                            <Link
                                                className="dropdown-item py-2"
                                                to="/login"
                                                onClick={() => setIsDropdownOpen(false)}
                                            >
                                                <i className="fa-solid fa-right-to-bracket me-2 text-primary"></i> Login
                                            </Link>
                                            <Link
                                                className="dropdown-item py-2"
                                                to="/signup"
                                                onClick={() => setIsDropdownOpen(false)}
                                            >
                                                <i className="fa-solid fa-user-plus me-2 text-success"></i> Signup
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
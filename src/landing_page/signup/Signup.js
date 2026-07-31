import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signup() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const res = await axios.post('http://localhost:8080/auth/signup', formData);
            if (res.data.success) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                setSuccess('Account created successfully! Logging you in...');
                setTimeout(() => {
                    navigate('/');
                }, 1000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container p-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5 p-4 shadow-sm border rounded bg-white">
                    <h2 className="text-center mb-4 text-primary font-weight-bold">Create Account</h2>
                    <p className="text-muted text-center mb-4">Sign up to get started with stock trading</p>
                    
                    {error && <div className="alert alert-danger mb-3">{error}</div>}
                    {success && <div className="alert alert-success mb-3">{success}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label font-weight-bold">Username</label>
                            <input
                                type="text"
                                name="username"
                                className="form-control"
                                placeholder="Enter username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label font-weight-bold">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label font-weight-bold">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2 mt-3 fw-bold"
                            disabled={loading}
                        >
                            {loading ? 'Registering...' : 'Sign Up'}
                        </button>
                    </form>

                    <div className="text-center mt-4">
                        <span className="text-muted">Already have an account? </span>
                        <Link to="/login" className="text-primary font-weight-bold text-decoration-none">
                            Log In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;
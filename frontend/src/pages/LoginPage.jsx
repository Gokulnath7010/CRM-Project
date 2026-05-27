import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import api from "../api/axios";

import "../styles/LoginPage.css";

function LoginPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        try {

            const response = await api.post(

                "auth/login/",

                formData
            );

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            localStorage.setItem(
                "username",
                response.data.username
            );

            localStorage.setItem(
                "role",
                response.data.role
                ?.trim()
                ?.toUpperCase()
            );

            localStorage.setItem(
                "profile_picture",

                response.data.profile_picture
                    ? `http://127.0.0.1:8000${response.data.profile_picture}`
                    : ""
            );

            navigate("/dashboard");

        } catch (err) {

            setError(
                "Invalid username or password"
            );
        }

        setLoading(false);
    };

    return (

        <div className="login-page">

            <div className="login-overlay">

                <div className="login-card">

                    <div className="login-header">

                        <h1>
                            Zenjade ERP
                        </h1>

                        <p>
                            Enterprise Resource Platform
                        </p>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="login-form"
                    >

                        <div className="input-group">

                            <label>
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                placeholder="Enter username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="input-group">

                            <label>
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {error && (

                            <div className="login-error">
                                {error}
                            </div>

                        )}

                        <button
                            type="submit"
                            className="login-btn"
                        >

                            {
                                loading
                                    ? "Signing In..."
                                    : "Sign In"
                            }

                        </button>

                        <p className="register-link">

                            Don't have an account?

                            <Link to="/register">

                                Register

                            </Link>

                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default LoginPage;
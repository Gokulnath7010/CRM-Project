import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../api/axios";

import "../styles/LoginPage.css";

function LoginPage() {

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            username: "",

            password: "",
        });

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit =
        async (e) => {

        e.preventDefault();

        setError("");

        try {

            setLoading(true);

            const response =
                await api.post(

                    "/auth/login/",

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

                "user",

                JSON.stringify({

                    username:
                        response.data.username,

                    role:
                        response.data.role,

                    profile_picture:
                        response.data.profile_picture,
                })
            );

            navigate("/dashboard");

        } catch (error) {

            setError(

                error?.response?.data?.detail ||

                "Invalid credentials"
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="login-page">

            <div className="login-card">

                <div className="login-header">

                    <h1>
                        Zenjade ERP
                    </h1>

                    <p>
                        Welcome back
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="login-form"
                >

                    <div className="login-field">

                        <label>
                            Username
                        </label>

                        <input

                            className="login-input"

                            type="text"

                            name="username"

                            placeholder="Enter username"

                            value={
                                formData.username
                            }

                            onChange={handleChange}

                            required
                        />

                    </div>

                    <div className="login-field">

                        <label>
                            Password
                        </label>

                        <input

                            className="login-input"

                            type="password"

                            name="password"

                            placeholder="Enter password"

                            value={
                                formData.password
                            }

                            onChange={handleChange}

                            required
                        />

                    </div>

                    {
                        error && (

                            <div className="login-error">

                                {error}

                            </div>
                        )
                    }

                    <button

                        type="submit"

                        className="login-btn"
                    >

                        {

                            loading

                            ? "Signing In..."

                            : "Login"
                        }

                    </button>

                    <div className="login-register-link">

                        Don't have an account?

                        <span
                            onClick={() =>
                                navigate("/register")
                            }
                        >

                            Register

                        </span>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default LoginPage;
import {
    useState,
} from "react";

import {
    useNavigate,
    Link,
} from "react-router-dom";

import api from "../api/axios";

import "../styles/RegisterPage.css";

function RegisterPage() {

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            username: "",

            email: "",

            phone: "",

            password: "",

            confirmPassword: "",
        });

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");

        if (
            formData.password !==
            formData.confirmPassword
        ) {

            setError(
                "Passwords do not match"
            );

            return;
        }

        try {

            await api.post(

                "auth/register/",

                {

                    username:
                        formData.username,

                    email:
                        formData.email,

                    phone:
                        formData.phone,

                    password:
                        formData.password,
                }
            );

            setSuccess(
                "Account created successfully. Waiting for admin approval."
            );

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        } catch (error) {

            console.log(error);

            setError(
                "Registration failed"
            );
        }
    };

    return (

        <div className="register-page">

            <div className="register-card">

                <h1>
                    Create Account
                </h1>

                <form
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    {
                        error && (

                            <p className="error">
                                {error}
                            </p>
                        )
                    }

                    {
                        success && (

                            <p className="success">
                                {success}
                            </p>
                        )
                    }

                    <button type="submit">

                        Register

                    </button>

                </form>

                <p>

                    Already have an account?

                    <Link to="/login">

                        Login

                    </Link>

                </p>

            </div>

        </div>
    );
}

export default RegisterPage;
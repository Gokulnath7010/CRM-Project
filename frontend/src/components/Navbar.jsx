import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useLocation,
} from "react-router-dom";

import api from "../api/axios";

import "../styles/Navbar.css";

function Navbar() {

    const navigate =
        useNavigate();

    const location =
        useLocation();

    const [darkMode, setDarkMode] =
        useState(false);

    const [notifications, setNotifications] =
        useState([]);

    useEffect(() => {

        const savedTheme =
            localStorage.getItem(
                "theme"
            );

        if (savedTheme === "dark") {

            document.body.classList.add(
                "dark"
            );

            setDarkMode(true);
        }

        fetchNotifications();

    }, []);

    const fetchNotifications =
        async () => {

        try {

            const response =
                await api.get(
                    "notifications/"
                );

            setNotifications(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const toggleTheme = () => {

        if (darkMode) {

            document.body.classList.remove(
                "dark"
            );

            localStorage.setItem(
                "theme",
                "light"
            );

        } else {

            document.body.classList.add(
                "dark"
            );

            localStorage.setItem(
                "theme",
                "dark"
            );
        }

        setDarkMode(!darkMode);
    };

    const logout = () => {

        localStorage.clear();

        navigate("/login");
    };

    return (

        <div className="navbar">

            <div className="navbar-title">

                Zenjade ERP

            </div>

            <div className="navbar-actions">

                <button
                    className="theme-btn"
                    onClick={toggleTheme}
                >

                    {
                        darkMode
                            ? "☀️"
                            : "🌙"
                    }

                </button>

                <div
                    className="notification-bell"

                    onClick={() =>
                        navigate(
                            "/notifications"
                        )
                    }
                >

                    🔔

                    <span className="notification-count">

                        {
                            notifications.length
                        }

                    </span>

                </div>

                {
                    location.pathname ===
                    "/dashboard" && (

                        <button
                            className="logout-btn"
                            onClick={logout}
                        >

                            Logout

                        </button>

                    )
                }

            </div>

        </div>
    );
}

export default Navbar;
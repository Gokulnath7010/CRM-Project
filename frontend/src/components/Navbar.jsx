import {
    useEffect,
    useState,
} from "react";

import GlobalSearch from "../components/GlobalSearch";
import NotificationBell from "../components/NotificationBell";

import "../styles/Navbar.css";

function Navbar() {

    const [darkMode, setDarkMode] =
        useState(false);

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

    }, []);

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

    return (

        <div className="navbar">

            <div className="navbar-logo">

                Zenjade CRM

            </div>

            <div className="navbar-actions">

                <div className="navbar-search-wrapper">

                    <GlobalSearch />

                </div>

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

                <NotificationBell />

            </div>

        </div>
    );
}

export default Navbar;
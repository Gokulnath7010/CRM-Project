import {
    NavLink,
    useNavigate,
} from "react-router-dom";

import {
    useState,
} from "react";

import "../styles/Sidebar.css";

function Sidebar() {

    const navigate =
        useNavigate();

    const [collapsed, setCollapsed] =
        useState(false);

    // SAFE LOCAL STORAGE READS

    const role = (
        localStorage.getItem("role") || ""
    ).trim() .toUpperCase();

    const username =
        localStorage.getItem("username") || "";

    const profilePicture =
        localStorage.getItem(
            "profile_picture"
        ) || "";

    // DEBUG

    console.log("ROLE =", role);

    // MENU CONFIG

    const menuItems = [

        {
            path: "/dashboard",
            label: "Dashboard",
            icon: "📊",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
                "VIEWER",
            ],
        },

        {
            path: "/users",
            label: "Users",
            icon: "🧑‍💼",
            roles: [
                "SUPERADMIN",
            ],
        },

        {
            path: "/leads",
            label: "Leads",
            icon: "🧲",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
            ],
        },

        {
            path: "/pipeline",
            label: "Pipeline",
            icon: "📈",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
            ],
        },

        {
            path: "/employees",
            label: "Employees",
            icon: "👥",
            roles: [
                "SUPERADMIN",
                "HR",
            ],
        },

        {
            path: "/attendance",
            label: "Attendance",
            icon: "📅",
            roles: [
                "SUPERADMIN",
                "HR",
                "MANAGER",
            ],
        },

        {
            path: "/tasks",
            label: "Tasks",
            icon: "✅",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
            ],
        },

        {
            path: "/projects",
            label: "Projects",
            icon: "🚀",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
            ],
        },

        {
            path: "/customers",
            label: "Customers",
            icon: "👤",
            roles: [
                "SUPERADMIN",
                "SALES",
            ],
        },

        {
            path: "/chat",
            label: "Team Chat",
            icon: "💬",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
            ],
        },

        {
            path: "/reports",
            label: "Reports",
            icon: "📑",
            roles: [
                "SUPERADMIN",
            ],
        },

        {
            path: "/inventory",
            label: "Inventory",
            icon: "📦",
            roles: [
                "SUPERADMIN",
                "MANAGER",
            ],
        },

        {
            path: "/documents",
            label: "Documents",
            icon: "📁",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
            ],
        },

        {
            path: "/finance",
            label: "Finance",
            icon: "💰",
            roles: [
                "SUPERADMIN",
            ],
        },

        {
            path: "/support",
            label: "Support",
            icon: "🛟",
            roles: [
                "SUPERADMIN",
                "SUPPORT",
            ],
        },

        {
            path: "/activity",
            label: "Activity",
            icon: "⚡",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
            ],
        },

        {
            path: "/notifications",
            label: "Notifications",
            icon: "🔔",
            roles: [
                "SUPERADMIN",
                "MANAGER",
                "SALES",
                "HR",
                "SUPPORT",
                "EMPLOYEE",
                "VIEWER",
            ],
        },

        {
            path: "/ai-assistant",
            label: "AI Assistant",
            icon: "🤖",
            roles: [
                "SUPERADMIN",
            ],
        },

        
    ];

    return (

        <div
            className={
                collapsed
                    ? "sidebar collapsed"
                    : "sidebar"
            }
        >

            {/* TOGGLE */}

            <button
                className="sidebar-toggle"

                onClick={() =>
                    setCollapsed(
                        !collapsed
                    )
                }
            >

                {
                    collapsed
                        ? "➡"
                        : "⬅"
                }

            </button>

            {/* PROFILE */}

            <div
                className="sidebar-profile"

                onClick={() =>
                    navigate("/profile")
                }
            >

                {
                    profilePicture ? (

                        <img
                            src={profilePicture}
                            alt="Profile"
                            className="sidebar-avatar"
                        />

                    ) : (

                        <div className="sidebar-avatar-placeholder">

                            {
                                username
                                    ?.charAt(0)
                                    ?.toUpperCase()
                            }

                        </div>
                    )
                }

                {
                    !collapsed && (

                        <>

                            <h3>
                                {username}
                            </h3>

                            <p>
                                {role}
                            </p>

                        </>

                    )
                }

            </div>

            {/* NAVIGATION */}

            <div className="sidebar-nav">

                {
                    menuItems

                        .filter((item) =>

                            item.roles.includes(role)
                        )

                        .map((item) => (

                            <NavLink
                                key={item.path}

                                to={item.path}

                                className={({ isActive }) =>

                                    isActive
                                        ? "active"
                                        : ""
                                }
                            >

                                <span>
                                    {item.icon}
                                </span>

                                {
                                    !collapsed && (

                                        <span>
                                            {item.label}
                                        </span>

                                    )
                                }

                            </NavLink>

                        ))
                }

            </div>

        </div>
    );
}

export default Sidebar;
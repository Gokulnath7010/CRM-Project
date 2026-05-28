import {
    useEffect,
    useState,
} from "react";

import {
    NavLink,
    useNavigate,
} from "react-router-dom";

import {

    LayoutDashboard,
    Users,
    UserPlus,
    Briefcase,
    FolderKanban,
    ClipboardList,
    CalendarCheck,
    FileText,
    Bell,
    LogOut,
    MessageCircle,
    Bot,
    ChartColumn,
    Boxes,
    Wallet,
    Headset,
    Menu,

} from "lucide-react";

import "../styles/Sidebar.css";

function Sidebar() {

    const navigate =
        useNavigate();

    const [collapsed, setCollapsed] =
        useState(false);

    const [user, setUser] =
        useState(null);

    useEffect(() => {

        const storedUser =
            localStorage.getItem(
                "user"
            );

        if (storedUser) {

            setUser(
                JSON.parse(storedUser)
            );
        }

    }, []);

    const logout = () => {

        localStorage.clear();

        navigate("/login");
    };

    const role =
        user?.role;

    const hasAccess =
        (roles) => {

            if (
                role ===
                "SUPERADMIN"
            ) {

                return true;
            }

            return roles.includes(role);
        };

    return (

        <div
            className={
                collapsed
                    ? "sidebar collapsed"
                    : "sidebar"
            }
        >

            <div className="sidebar-top">

                <button
                    className="sidebar-toggle"
                    onClick={() =>
                        setCollapsed(!collapsed)
                    }
                >

                    <Menu size={20} />

                </button>

            </div>

            <div className="sidebar-scroll">

                <div
                    className="sidebar-profile"
                    onClick={() =>
                        navigate("/profile")
                    }
                >

                    {

                        user?.profile_picture ? (

                            <img
                                src={`http://127.0.0.1:8000${user.profile_picture}`}
                                alt="Profile"
                                className="sidebar-profile-image"
                            />

                        ) : (

                            <div className="sidebar-profile-placeholder">

                                {
                                    user?.username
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
                                    {user?.username}
                                </h3>

                                <span>
                                    {role}
                                </span>
                            </>
                        )
                    }

                </div>

                <div className="sidebar-menu">

                    <NavLink
                        to="/dashboard"
                        className="sidebar-link"
                    >
                        <LayoutDashboard size={20} />

                        {
                            !collapsed &&
                            "Dashboard"
                        }
                    </NavLink>

                    {
                        hasAccess([
                            "SUPERADMIN"
                        ]) && (

                            <NavLink
                                to="/users"
                                className="sidebar-link"
                            >
                                <Users size={20} />

                                {
                                    !collapsed &&
                                    "Users"
                                }
                            </NavLink>
                        )
                    }

                    {
                        hasAccess([
                            "SALES",
                            "MANAGER",
                        ]) && (

                            <>
                                <NavLink
                                    to="/leads"
                                    className="sidebar-link"
                                >
                                    <UserPlus size={20} />

                                    {
                                        !collapsed &&
                                        "Leads"
                                    }
                                </NavLink>

                                <NavLink
                                    to="/pipeline"
                                    className="sidebar-link"
                                >
                                    <FolderKanban size={20} />

                                    {
                                        !collapsed &&
                                        "Pipeline"
                                    }
                                </NavLink>
                            </>
                        )
                    }

                    {
                        hasAccess([
                            "HR"
                        ]) && (

                            <>
                                <NavLink
                                    to="/employees"
                                    className="sidebar-link"
                                >
                                    <Briefcase size={20} />

                                    {
                                        !collapsed &&
                                        "Employees"
                                    }
                                </NavLink>

                                <NavLink
                                    to="/attendance"
                                    className="sidebar-link"
                                >
                                    <CalendarCheck size={20} />

                                    {
                                        !collapsed &&
                                        "Attendance"
                                    }
                                </NavLink>
                            </>
                        )
                    }

                    <NavLink
                        to="/projects"
                        className="sidebar-link"
                    >
                        <FolderKanban size={20} />

                        {
                            !collapsed &&
                            "Projects"
                        }
                    </NavLink>

                    <NavLink
                        to="/tasks"
                        className="sidebar-link"
                    >
                        <ClipboardList size={20} />

                        {
                            !collapsed &&
                            "Tasks"
                        }
                    </NavLink>

                    <NavLink
                        to="/documents"
                        className="sidebar-link"
                    >
                        <FileText size={20} />

                        {
                            !collapsed &&
                            "Documents"
                        }
                    </NavLink>

                    <NavLink
                        to="/chat"
                        className="sidebar-link"
                    >
                        <MessageCircle size={20} />

                        {
                            !collapsed &&
                            "Chat"
                        }
                    </NavLink>

                    <NavLink
                        to="/activity"
                        className="sidebar-link"
                    >
                        <Bell size={20} />

                        {
                            !collapsed &&
                            "Activity"
                        }
                    </NavLink>

                    {
                        hasAccess([
                            "SUPERADMIN"
                        ]) && (

                            <>
                                <NavLink
                                    to="/reports"
                                    className="sidebar-link"
                                >
                                    <ChartColumn size={20} />

                                    {
                                        !collapsed &&
                                        "Reports"
                                    }
                                </NavLink>

                                <NavLink
                                    to="/inventory"
                                    className="sidebar-link"
                                >
                                    <Boxes size={20} />

                                    {
                                        !collapsed &&
                                        "Inventory"
                                    }
                                </NavLink>

                                <NavLink
                                    to="/finance"
                                    className="sidebar-link"
                                >
                                    <Wallet size={20} />

                                    {
                                        !collapsed &&
                                        "Finance"
                                    }
                                </NavLink>

                                <NavLink
                                    to="/support"
                                    className="sidebar-link"
                                >
                                    <Headset size={20} />

                                    {
                                        !collapsed &&
                                        "Support"
                                    }
                                </NavLink>

                                <NavLink
                                    to="/ai-assistant"
                                    className="sidebar-link"
                                >
                                    <Bot size={20} />

                                    {
                                        !collapsed &&
                                        "AI Assistant"
                                    }
                                </NavLink>
                            </>
                        )
                    }

                </div>

                <button
                    className="sidebar-logout-btn"
                    onClick={logout}
                >

                    <LogOut size={20} />

                    {
                        !collapsed &&
                        "Logout"
                    }

                </button>

            </div>

        </div>
    );
}

export default Sidebar;
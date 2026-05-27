import {
    useEffect,
    useState,
} from "react";

import api from "../api/axios";

import "../styles/UserManagementPage.css";

function UserManagementPage() {

    const [users, setUsers] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [roleFilter, setRoleFilter] =
        useState("ALL");

    useEffect(() => {

        fetchUsers();

    }, []);

    const fetchUsers = async () => {

        try {

            const response =
                await api.get(
                    "auth/users/"
                );

            setUsers(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const handleRoleChange =
        async (
            id,
            newRole
        ) => {

            try {

                await api.patch(

                    `auth/users/${id}/`,

                    {
                        role: newRole,
                    }
                );

                fetchUsers();

            } catch (error) {

                console.log(error);

                alert(
                    "Failed to update role"
                );
            }
        };

    const handleStatusToggle =
        async (user) => {

            if (
                user.username
                    ?.toLowerCase()
                === "gokul"
            ) {

                alert(
                    "Protected account cannot be modified"
                );

                return;
            }

            try {

                await api.patch(

                    `auth/users/${user.id}/`,

                    {
                        is_active_user:
                            !user.is_active_user,
                    }
                );

                fetchUsers();

            } catch (error) {

                console.log(error);
            }
        };

    const handleDelete =
        async (user) => {

            if (
                user.username
                    ?.toLowerCase()
                === "gokul"
            ) {

                alert(
                    "Protected account cannot be deleted"
                );

                return;
            }

            const confirmDelete =
                window.confirm(

                    `Delete ${user.username}?`
                );

            if (!confirmDelete)
                return;

            try {

                await api.delete(

                    `auth/users/delete/${user.id}/`
                );

                fetchUsers();

            } catch (error) {

                console.log(error);
            }
        };

    // FILTERS

    const filteredUsers =

    users

        .filter(

            (user) =>

                user.username
                    ?.toLowerCase()

                !== "gokul"
        )

        .filter((user) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                user.username
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                user.email
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                user.role
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesRole =

                roleFilter === "ALL"

                ||

                user.role ===
                roleFilter;

            return (
                matchesSearch
                &&
                matchesRole
            );
        });
    // STATS

    const totalUsers =
        users.length;

    const activeUsers =

        users.filter(
            (u) => u.is_active_user
        ).length;

    const admins =

        users.filter(

            (u) =>

                u.role ===
                "SUPERADMIN"

                ||

                u.role ===
                "COMPANYADMIN"

        ).length;

    const employees =

        users.filter(
            (u) =>
                u.role ===
                "EMPLOYEE"
        ).length;

    return (

        <div className="users-page">

            {/* TOPBAR */}

            <div className="users-topbar">

                <div className="users-title-section">

                    <h1>
                        User Management
                    </h1>

                    <p>
                        Manage roles,
                        permissions and
                        enterprise accounts
                    </p>

                </div>

            </div>

            {/* STATS */}

            <div className="users-stats-grid">

                <div className="users-stat-card">

                    <div className="users-stat-icon">
                        👥
                    </div>

                    <h3>
                        Total Users
                    </h3>

                    <h2>
                        {totalUsers}
                    </h2>

                </div>

                <div className="users-stat-card">

                    <div className="users-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Active Users
                    </h3>

                    <h2>
                        {activeUsers}
                    </h2>

                </div>

                <div className="users-stat-card">

                    <div className="users-stat-icon">
                        🛡️
                    </div>

                    <h3>
                        Admins
                    </h3>

                    <h2>
                        {admins}
                    </h2>

                </div>

                <div className="users-stat-card">

                    <div className="users-stat-icon">
                        👨‍💻
                    </div>

                    <h3>
                        Employees
                    </h3>

                    <h2>
                        {employees}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="users-filter-bar">

                <div className="users-search">

                    <input

                        type="text"

                        placeholder="Search users..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="users-filter-select">

                    <select

                        value={roleFilter}

                        onChange={(e) =>
                            setRoleFilter(
                                e.target.value
                            )
                        }
                    >

                        <option value="ALL">
                            All Roles
                        </option>

                        <option value="SUPERADMIN">
                            SUPERADMIN
                        </option>

                        <option value="COMPANYADMIN">
                            COMPANYADMIN
                        </option>

                        <option value="MANAGER">
                            MANAGER
                        </option>

                        <option value="HR">
                            HR
                        </option>

                        <option value="EMPLOYEE">
                            EMPLOYEE
                        </option>

                        <option value="VIEWER">
                            VIEWER
                        </option>

                    </select>

                </div>

            </div>

            {/* USER GRID */}

            <div className="users-grid">

                {
                    filteredUsers.length > 0 ? (

                        filteredUsers.map((user) => {

                            const isProtectedUser =

                                user.username
                                    ?.toLowerCase()

                                === "gokul";

                            return (

                                <div
                                    key={user.id}
                                    className="user-card"
                                >

                                    <div className="user-card-top">

                                        <div className="user-avatar">

                                            {
                                                user.username
                                                    ?.charAt(0)
                                            }

                                        </div>

                                        <div>

                                            <h2>
                                                {
                                                    user.username
                                                }
                                            </h2>

                                            <p>
                                                {
                                                    user.email
                                                }
                                            </p>

                                        </div>

                                    </div>

                                    <div className="user-badges">

                                        <span className="role-badge">

                                            {
                                                user.role
                                            }

                                        </span>

                                        <span

                                            className={
                                                user.is_active_user

                                                    ? "status-badge active"

                                                    : "status-badge inactive"
                                            }
                                        >

                                            {
                                                user.is_active_user

                                                    ? "Active"

                                                    : "Inactive"
                                            }

                                        </span>

                                        {
                                            isProtectedUser && (

                                                <span className="owner-badge">

                                                    OWNER

                                                </span>

                                            )
                                        }

                                    </div>

                                    <div className="user-actions">

                                        <select

                                            value={
                                                user.role
                                            }

                                            disabled={
                                                isProtectedUser
                                            }

                                            onChange={(e) =>
                                                handleRoleChange(

                                                    user.id,

                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option value="VIEWER">
                                                VIEWER
                                            </option>

                                            <option value="EMPLOYEE">
                                                EMPLOYEE
                                            </option>

                                            <option value="HR">
                                                HR
                                            </option>

                                            <option value="SALES">
                                                SALES
                                            </option>

                                            <option value="MANAGER">
                                                MANAGER
                                            </option>

                                            <option value="SUPPORT">
                                                SUPPORT
                                            </option>

                                            <option value="COMPANYADMIN">
                                                COMPANYADMIN
                                            </option>

                                            <option value="SUPERADMIN">
                                                SUPERADMIN
                                            </option>

                                        </select>

                                        <button

                                            onClick={() =>
                                                handleStatusToggle(
                                                    user
                                                )
                                            }

                                            disabled={
                                                isProtectedUser
                                            }
                                        >

                                            {
                                                user.is_active_user

                                                    ? "Deactivate"

                                                    : "Activate"
                                            }

                                        </button>

                                        <button

                                            className="delete-btn"

                                            onClick={() =>
                                                handleDelete(
                                                    user
                                                )
                                            }

                                            disabled={
                                                isProtectedUser
                                            }
                                        >

                                            Delete

                                        </button>

                                    </div>

                                </div>

                            );
                        })

                    ) : (

                        <div className="no-users">

                            No users found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default UserManagementPage;
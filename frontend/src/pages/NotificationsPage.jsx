import {
    useEffect,
    useState,
} from "react";

import api from "../api/axios";

import "../styles/NotificationsPage.css";

function NotificationsPage() {

    const [notifications, setNotifications] =
        useState([]);

    const [search, setSearch] =
        useState("");

    useEffect(() => {

        fetchNotifications();

    }, []);

    const fetchNotifications = async () => {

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

    // FILTER

    const filteredNotifications =

        notifications.filter(
            (notification) => {

                const searchText =
                    search.toLowerCase();

                return (

                    notification.title
                        ?.toLowerCase()
                        .includes(searchText)

                    ||

                    notification.message
                        ?.toLowerCase()
                        .includes(searchText)
                );
            }
        );

    // STATS

    const totalNotifications =
        notifications.length;

    const unreadNotifications =
        notifications.filter(
            (n) => !n.is_read
        ).length;

    const criticalNotifications =
        notifications.filter(
            (n) =>
                n.priority ===
                "HIGH"
        ).length;

    const systemNotifications =
        notifications.filter(
            (n) =>
                n.type ===
                "SYSTEM"
        ).length;

    // ICON

    const getIcon = (type) => {

        switch (type) {

            case "TASK":
                return "📋";

            case "PROJECT":
                return "🚀";

            case "ALERT":
                return "⚠️";

            case "SYSTEM":
                return "🖥️";

            default:
                return "🔔";
        }
    };

    return (

        <div className="notifications-page">

            {/* TOPBAR */}

            <div className="notifications-topbar">

                <div className="notifications-title-section">

                    <h1>
                        Notification Center
                    </h1>

                    <p>
                        Stay updated with
                        enterprise activities
                    </p>

                </div>

            </div>

            {/* STATS */}

            <div className="notifications-stats-grid">

                <div className="notifications-stat-card">

                    <div className="notifications-stat-icon">
                        🔔
                    </div>

                    <h3>
                        Total Notifications
                    </h3>

                    <h2>
                        {
                            totalNotifications
                        }
                    </h2>

                </div>

                <div className="notifications-stat-card">

                    <div className="notifications-stat-icon">
                        📩
                    </div>

                    <h3>
                        Unread
                    </h3>

                    <h2>
                        {
                            unreadNotifications
                        }
                    </h2>

                </div>

                <div className="notifications-stat-card">

                    <div className="notifications-stat-icon">
                        ⚠️
                    </div>

                    <h3>
                        Critical Alerts
                    </h3>

                    <h2>
                        {
                            criticalNotifications
                        }
                    </h2>

                </div>

                <div className="notifications-stat-card">

                    <div className="notifications-stat-icon">
                        🖥️
                    </div>

                    <h3>
                        System Updates
                    </h3>

                    <h2>
                        {
                            systemNotifications
                        }
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="notifications-filter-bar">

                <div className="notifications-search">

                    <input

                        type="text"

                        placeholder="Search notifications..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

            </div>

            {/* LIST */}

            <div className="notifications-list">

                {
                    filteredNotifications.length > 0 ? (

                        filteredNotifications.map(

                            (
                                notification,
                                index
                            ) => (

                                <div

                                    key={
                                        notification.id
                                        ||
                                        index
                                    }

                                    className={
                                        notification.is_read

                                        ? "notification-card"

                                        : "notification-card unread"
                                    }
                                >

                                    {/* ICON */}

                                    <div className="notification-icon">

                                        {
                                            getIcon(
                                                notification.type
                                            )
                                        }

                                    </div>

                                    {/* CONTENT */}

                                    <div className="notification-content">

                                        <div className="notification-header">

                                            <h3>

                                                {
                                                    notification.title
                                                }

                                            </h3>

                                            <span
                                                className={
                                                    `notification-priority ${notification.priority?.toLowerCase()}`
                                                }
                                            >

                                                {
                                                    notification.priority
                                                    ||
                                                    "NORMAL"
                                                }

                                            </span>

                                        </div>

                                        <p>

                                            {
                                                notification.message
                                            }

                                        </p>

                                        <div className="notification-footer">

                                            <span>

                                                {
                                                    notification.created_at
                                                    ||
                                                    "Just now"
                                                }

                                            </span>

                                        </div>

                                    </div>

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-notifications">

                            No notifications found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default NotificationsPage;
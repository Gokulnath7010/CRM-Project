import {
    useEffect,
    useState,
} from "react";

import api from "../api/axios";

import "../styles/ActivityPage.css";

function ActivityPage() {

    const [activities, setActivities] =
        useState([]);

    const [search, setSearch] =
        useState("");

    useEffect(() => {

        fetchActivities();

    }, []);

    const fetchActivities = async () => {

        try {

            const response =
                await api.get(
                    "activities/"
                );

            setActivities(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    // FILTER

    const filteredActivities =

        activities.filter(
            (activity) => {

                const searchText =
                    search.toLowerCase();

                return (

                    activity.action
                        ?.toLowerCase()
                        .includes(searchText)

                    ||

                    activity.user_name
                        ?.toLowerCase()
                        .includes(searchText)
                );
            }
        );

    // STATS

    const totalActivities =
        activities.length;

    const todayActivities =

        activities.filter((a) => {

            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];

            return (
                a.created_at
                    ?.includes(today)
            );
        }).length;

    const securityEvents =

        activities.filter((a) =>

            a.action
                ?.toLowerCase()
                .includes("login")

            ||

            a.action
                ?.toLowerCase()
                .includes("password")
        ).length;

    const systemEvents =

        activities.filter((a) =>

            a.action
                ?.toLowerCase()
                .includes("system")

            ||

            a.action
                ?.toLowerCase()
                .includes("server")
        ).length;

    // ICON

    const getActivityIcon = (
        action
    ) => {

        const text =
            action?.toLowerCase();

        if (
            text?.includes("task")
        ) return "📋";

        if (
            text?.includes("project")
        ) return "🚀";

        if (
            text?.includes("employee")
        ) return "👤";

        if (
            text?.includes("login")
        ) return "🔐";

        if (
            text?.includes("notification")
        ) return "🔔";

        return "⚡";
    };

    return (

        <div className="activity-page">

            {/* TOPBAR */}

            <div className="activity-topbar">

                <div className="activity-title-section">

                    <h1>
                        Activity Center
                    </h1>

                    <p>
                        Monitor enterprise
                        actions and system
                        events
                    </p>

                </div>

            </div>

            {/* STATS */}

            <div className="activity-stats-grid">

                <div className="activity-stat-card">

                    <div className="activity-stat-icon">
                        ⚡
                    </div>

                    <h3>
                        Total Activities
                    </h3>

                    <h2>
                        {totalActivities}
                    </h2>

                </div>

                <div className="activity-stat-card">

                    <div className="activity-stat-icon">
                        📅
                    </div>

                    <h3>
                        Today's Activities
                    </h3>

                    <h2>
                        {todayActivities}
                    </h2>

                </div>

                <div className="activity-stat-card">

                    <div className="activity-stat-icon">
                        🔐
                    </div>

                    <h3>
                        Security Events
                    </h3>

                    <h2>
                        {securityEvents}
                    </h2>

                </div>

                <div className="activity-stat-card">

                    <div className="activity-stat-icon">
                        🖥️
                    </div>

                    <h3>
                        System Events
                    </h3>

                    <h2>
                        {systemEvents}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="activity-filter-bar">

                <div className="activity-search">

                    <input

                        type="text"

                        placeholder="Search activities..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

            </div>

            {/* TIMELINE */}

            <div className="activity-timeline">

                {
                    filteredActivities.length > 0 ? (

                        filteredActivities.map(

                            (
                                activity,
                                index
                            ) => (

                                <div

                                    key={
                                        activity.id
                                        ||
                                        index
                                    }

                                    className="activity-card"
                                >

                                    {/* ICON */}

                                    <div className="activity-icon">

                                        {
                                            getActivityIcon(
                                                activity.action
                                            )
                                        }

                                    </div>

                                    {/* CONTENT */}

                                    <div className="activity-content">

                                        <div className="activity-header">

                                            <h3>

                                                {
                                                    activity.user_name
                                                    ||
                                                    "System"
                                                }

                                            </h3>

                                            <span>

                                                {
                                                    activity.created_at
                                                    ||
                                                    "Just now"
                                                }

                                            </span>

                                        </div>

                                        <p className="activity-action">

                                            {
                                                activity.action
                                            }

                                        </p>

                                    </div>

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-activities">

                            No activity logs found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default ActivityPage;
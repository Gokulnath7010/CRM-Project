import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/SupportPage.css";

function SupportPage() {

    const navigate =
        useNavigate();

    const [tickets, setTickets] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [priorityFilter, setPriorityFilter] =
        useState("ALL");

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    useEffect(() => {

        fetchTickets();

    }, []);

    const fetchTickets = async () => {

        try {

            const response =
                await api.get(
                    "support/"
                );

            setTickets(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    // FILTERS

    const filteredTickets =

        tickets.filter((ticket) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                ticket.issue_title
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                ticket.customer_name
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesPriority =

                priorityFilter === "ALL"

                ||

                ticket.priority ===
                priorityFilter;

            const matchesStatus =

                statusFilter === "ALL"

                ||

                ticket.status ===
                statusFilter;

            return (
                matchesSearch
                &&
                matchesPriority
                &&
                matchesStatus
            );
        });

    // STATS

    const totalTickets =
        tickets.length;

    const openTickets =

        tickets.filter(
            (ticket) =>
                ticket.status ===
                "OPEN"
        ).length;

    const progressTickets =

        tickets.filter(
            (ticket) =>
                ticket.status ===
                "IN_PROGRESS"
        ).length;

    const resolvedTickets =

        tickets.filter(
            (ticket) =>
                ticket.status ===
                "RESOLVED"
        ).length;

    return (

        <div className="support-page">

            {/* TOPBAR */}

            <div className="support-topbar">

                <div className="support-title-section">

                    <h1>
                        Support Desk
                    </h1>

                    <p>
                        Manage customer issues
                        and service operations
                    </p>

                </div>

                <button

                    className="create-ticket-btn"

                    onClick={() =>
                        navigate(
                            "/support/create"
                        )
                    }
                >

                    + Create Ticket

                </button>

            </div>

            {/* KPI CARDS */}

            <div className="support-stats-grid">

                <div className="support-stat-card">

                    <div className="support-stat-icon">
                        🎫
                    </div>

                    <h3>
                        Total Tickets
                    </h3>

                    <h2>
                        {totalTickets}
                    </h2>

                </div>

                <div className="support-stat-card">

                    <div className="support-stat-icon">
                        📩
                    </div>

                    <h3>
                        Open Tickets
                    </h3>

                    <h2>
                        {openTickets}
                    </h2>

                </div>

                <div className="support-stat-card">

                    <div className="support-stat-icon">
                        🚀
                    </div>

                    <h3>
                        In Progress
                    </h3>

                    <h2>
                        {progressTickets}
                    </h2>

                </div>

                <div className="support-stat-card">

                    <div className="support-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Resolved
                    </h3>

                    <h2>
                        {resolvedTickets}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="support-filter-bar">

                <div className="support-search">

                    <input

                        type="text"

                        placeholder="Search tickets..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="support-filter-select">

                    <select

                        value={priorityFilter}

                        onChange={(e) =>
                            setPriorityFilter(
                                e.target.value
                            )
                        }
                    >

                        <option value="ALL">
                            All Priority
                        </option>

                        <option value="LOW">
                            LOW
                        </option>

                        <option value="MEDIUM">
                            MEDIUM
                        </option>

                        <option value="HIGH">
                            HIGH
                        </option>

                    </select>

                </div>

                <div className="support-filter-select">

                    <select

                        value={statusFilter}

                        onChange={(e) =>
                            setStatusFilter(
                                e.target.value
                            )
                        }
                    >

                        <option value="ALL">
                            All Status
                        </option>

                        <option value="OPEN">
                            OPEN
                        </option>

                        <option value="IN_PROGRESS">
                            IN PROGRESS
                        </option>

                        <option value="RESOLVED">
                            RESOLVED
                        </option>

                    </select>

                </div>

            </div>

            {/* TICKETS GRID */}

            <div className="support-grid">

                {
                    filteredTickets.length > 0 ? (

                        filteredTickets.map(
                            (ticket) => (

                                <div

                                    key={ticket.id}

                                    className="support-card"
                                >

                                    {/* TOP */}

                                    <div className="support-card-top">

                                        <div className="support-avatar">

                                            {
                                                ticket.customer_name
                                                    ?.charAt(0)
                                            }

                                        </div>

                                        <div>

                                            <h2>

                                                {
                                                    ticket.issue_title
                                                }

                                            </h2>

                                            <p>

                                                {
                                                    ticket.customer_name
                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {/* DESCRIPTION */}

                                    <p className="support-description">

                                        {
                                            ticket.description
                                        }

                                    </p>

                                    {/* ASSIGNED */}

                                    <div className="support-meta">

                                        👨 Assigned:
                                        {" "}

                                        {
                                            ticket.assigned_username
                                            ||
                                            "Unassigned"
                                        }

                                    </div>

                                    {/* FOOTER */}

                                    <div className="support-footer">

                                        <span

                                            className={
                                                `support-priority ${ticket.priority.toLowerCase()}`
                                            }
                                        >

                                            {
                                                ticket.priority
                                            }

                                        </span>

                                        <span

                                            className={
                                                `support-status ${ticket.status.toLowerCase()}`
                                            }
                                        >

                                            {
                                                ticket.status
                                            }

                                        </span>

                                    </div>

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-support-tickets">

                            No support tickets found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default SupportPage;
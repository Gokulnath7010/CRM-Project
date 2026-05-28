import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/LeadsPage.css";

function LeadsPage() {

    const navigate =
        useNavigate();

    const [leads, setLeads] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [stageFilter, setStageFilter] =
        useState("ALL");

    useEffect(() => {

        fetchLeads();

    }, []);

    const fetchLeads = async () => {

        try {

            const response =
                await api.get(
                    "leads/"
                );

            setLeads(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const filteredLeads =

        leads.filter((lead) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                lead.name
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                lead.company
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                lead.email
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                lead.source
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesStage =

                stageFilter === "ALL"

                ||

                lead.stage ===
                stageFilter;

            return (
                matchesSearch
                &&
                matchesStage
            );
        });

    // STATS

    const totalLeads =
        leads.length;

    const qualifiedLeads =

        leads.filter(
            (lead) =>
                lead.stage ===
                "QUALIFIED"
        ).length;

    const wonDeals =

        leads.filter(
            (lead) =>
                lead.status ===
                "WON"
        ).length;

    const pipelineValue =

        leads.reduce(

            (total, lead) =>

                total
                +
                Number(
                    lead.deal_value || 0
                ),

            0
        );

        const handleDeleteLead =
            async (id) => {

            const confirmed =
                window.confirm(
                    "Delete this lead?"
                );

            if (!confirmed) return;

            try {

                await api.delete(
                    `leads/${id}/`
                );

                fetchLeads();

            } catch (error) {

                console.log(error);
            }
        };

    return (

        <div className="leads-page">

            {/* TOPBAR */}

            <div className="leads-topbar">

                <div className="leads-title-section">

                    <h1>
                        Leads Management
                    </h1>

                    <p>
                        Track opportunities and
                        manage enterprise sales pipeline
                    </p>

                </div>

                <button

                    className="add-lead-btn"

                    onClick={() =>
                        navigate(
                            "/leads/create"
                        )
                    }
                >

                    + Add Lead

                </button>

            </div>

            {/* KPI CARDS */}

            <div className="lead-stats-grid">

                <div className="lead-stat-card">

                    <div className="lead-stat-icon">
                        📈
                    </div>

                    <h3>
                        Total Leads
                    </h3>

                    <h2>
                        {totalLeads}
                    </h2>

                </div>

                <div className="lead-stat-card">

                    <div className="lead-stat-icon">
                        🚀
                    </div>

                    <h3>
                        Qualified
                    </h3>

                    <h2>
                        {qualifiedLeads}
                    </h2>

                </div>

                <div className="lead-stat-card">

                    <div className="lead-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Won Deals
                    </h3>

                    <h2>
                        {wonDeals}
                    </h2>

                </div>

                <div className="lead-stat-card">

                    <div className="lead-stat-icon">
                        💰
                    </div>

                    <h3>
                        Pipeline Value
                    </h3>

                    <h2>
                        ₹
                        {pipelineValue}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="leads-filter-bar">

                <div className="leads-search">

                    <input

                        type="text"

                        placeholder="Search leads..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="leads-filter-select">

                    <select

                        value={stageFilter}

                        onChange={(e) =>
                            setStageFilter(
                                e.target.value
                            )
                        }
                    >

                        <option value="ALL">
                            All Stages
                        </option>

                        <option value="NEW">
                            New
                        </option>

                        <option value="QUALIFIED">
                            Qualified
                        </option>

                        <option value="PROPOSAL">
                            Proposal
                        </option>

                        <option value="NEGOTIATION">
                            Negotiation
                        </option>

                        <option value="WON">
                            Won
                        </option>

                        <option value="LOST">
                            Lost
                        </option>

                    </select>

                </div>

            </div>

            {/* LEADS GRID */}

            <div className="leads-grid">

                {
                    filteredLeads.length > 0 ? (

                        filteredLeads.map((lead) => (

                            <div
                                key={lead.id}
                                className="lead-card"
                            >

                                <div className="lead-card-top">

                                    <div className="lead-card-user">

                                        <div className="lead-avatar">

                                            {
                                                lead.name
                                                    ?.charAt(0)
                                            }

                                        </div>

                                        <div>

                                            <h2>
                                                {lead.name}
                                            </h2>

                                            <p>
                                                {lead.company}
                                            </p>

                                        </div>

                                    </div>

                                    <button

                                        className="lead-edit-btn"

                                        onClick={() =>
                                            navigate(
                                                `/leads/edit/${lead.id}`
                                            )
                                        }
                                    >

                                        Edit

                                    </button>

                                </div>

                                <div className="lead-info">

                                    <div>
                                        📧 {lead.email}
                                    </div>

                                    <div>
                                        📞 {lead.phone}
                                    </div>

                                    <div>
                                        🌐 {lead.source}
                                    </div>

                                    <div>
                                        💰 ₹ {lead.deal_value}
                                    </div>

                                </div>

                                <div className="lead-badges">

                                    <span className="lead-stage">

                                        {lead.stage}

                                    </span>

                                    <span className="lead-status">

                                        {lead.status}

                                    </span>

                                </div>

                                <div className="lead-notes">

                                    {
                                        lead.notes
                                            || "No notes available"
                                    }

                                </div>

                            

                            </div>

                        ))

                    ) : (

                        <div className="no-leads">

                            No leads found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default LeadsPage;
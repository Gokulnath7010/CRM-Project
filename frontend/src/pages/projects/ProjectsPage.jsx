import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/ProjectsPage.css";

function ProjectsPage() {

    const navigate =
        useNavigate();

    const [projects, setProjects] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    const role = (
        localStorage.getItem("role")
        || ""
    )
    .trim()
    .toUpperCase();

    useEffect(() => {

        fetchProjects();

    }, []);

    const fetchProjects = async () => {

        try {

            const response =
                await api.get(
                    "projects/"
                );

            setProjects(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const canCreateProject = [

        "SUPERADMIN",

        "COMPANYADMIN",

        "MANAGER",

    ].includes(role);

    const filteredProjects =

        projects.filter((project) => {

            const matchesSearch =

                project.name
                    ?.toLowerCase()

                    .includes(
                        search.toLowerCase()
                    );

            const matchesStatus =

                statusFilter === "ALL"

                ||

                project.status ===
                statusFilter;

            return (
                matchesSearch
                &&
                matchesStatus
            );
        });

    const totalProjects =
        projects.length;

    const completedProjects =

        projects.filter(
            (p) =>
                p.status ===
                "COMPLETED"
        ).length;

    const inProgressProjects =

        projects.filter(
            (p) =>
                p.status ===
                "IN_PROGRESS"
        ).length;

    const planningProjects =

        projects.filter(
            (p) =>
                p.status ===
                "PLANNING"
        ).length;

    return (

        <div className="projects-content">

            {/* TOPBAR */}

            <div className="projects-topbar">

                <div className="projects-title-section">

                    <h1>
                        Project Management
                    </h1>

                    <p>
                        Manage enterprise projects,
                        teams and delivery pipelines
                    </p>

                </div>

                {
                    canCreateProject && (

                        <button

                            className="create-project-btn"

                            onClick={() =>
                                navigate(
                                    "/projects/create"
                                )
                            }
                        >

                            + Create Project

                        </button>

                    )
                }

            </div>

            {/* STATS */}

            <div className="project-stats-grid">

                <div className="project-stat-card stat-total">

                    <div className="project-stat-icon">
                        📁
                    </div>

                    <h3>
                        Total Projects
                    </h3>

                    <h2>
                        {totalProjects}
                    </h2>

                    <p>
                        All enterprise projects
                    </p>

                </div>

                <div className="project-stat-card stat-planning">

                    <div className="project-stat-icon">
                        📝
                    </div>

                    <h3>
                        Planning
                    </h3>

                    <h2>
                        {planningProjects}
                    </h2>

                    <p>
                        Upcoming active planning
                    </p>

                </div>

                <div className="project-stat-card stat-progress">

                    <div className="project-stat-icon">
                        🚀
                    </div>

                    <h3>
                        In Progress
                    </h3>

                    <h2>
                        {inProgressProjects}
                    </h2>

                    <p>
                        Currently executing
                    </p>

                </div>

                <div className="project-stat-card stat-completed">

                    <div className="project-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Completed
                    </h3>

                    <h2>
                        {completedProjects}
                    </h2>

                    <p>
                        Successfully delivered
                    </p>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="projects-filter-bar">

                <div className="projects-search">

                    <input

                        type="text"

                        placeholder="Search projects..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="projects-filter-select">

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

                        <option value="PLANNING">
                            Planning
                        </option>

                        <option value="IN_PROGRESS">
                            In Progress
                        </option>

                        <option value="COMPLETED">
                            Completed
                        </option>

                    </select>

                </div>

            </div>

            {/* PROJECT GRID */}

            <div className="projects-grid">

                {
                    filteredProjects.length > 0 ? (

                        filteredProjects.map((project) => {

                            const statusClass =

                                project.status ===
                                "PLANNING"

                                    ? "status-planning"

                                    : project.status ===
                                    "IN_PROGRESS"

                                    ? "status-progress"

                                    : "status-completed";

                            return (

                                <div
                                    key={project.id}
                                    className="project-card"
                                >

                                    <h2>
                                        {project.name}
                                    </h2>

                                    <p>
                                        {
                                            project.description
                                        }
                                    </p>

                                    <div className="project-meta">

                                        <div className="project-meta-item">

                                            <span>
                                                Manager
                                            </span>

                                            <span>
                                                {
                                                    project.manager_name
                                                }
                                            </span>

                                        </div>

                                        <div className="project-meta-item">

                                            <span>
                                                Status
                                            </span>

                                            <span
                                                className={`project-status ${statusClass}`}
                                            >

                                                {
                                                    project.status.replace(
                                                        "_",
                                                        " "
                                                    )
                                                }

                                            </span>

                                        </div>

                                    </div>

                                    <div className="project-progress">

                                        <div className="project-progress-top">

                                            <span>
                                                Completion
                                            </span>

                                            <span>
                                                {
                                                    project.completion_percentage
                                                }%
                                            </span>

                                        </div>

                                        <div className="project-progress-bar">

                                            <div

                                                className="project-progress-fill"

                                                style={{

                                                    width:
                                                        `${project.completion_percentage}%`
                                                }}
                                            />

                                        </div>

                                    </div>

                                </div>

                            );
                        })

                    ) : (

                        <div className="no-projects">

                            <h2>
                                No Projects Found
                            </h2>

                            <p>
                                Start by creating your
                                first enterprise project.
                            </p>

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default ProjectsPage;
import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/TasksPage.css";

function TasksPage() {

    const navigate =
        useNavigate();

    const [tasks, setTasks] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [priorityFilter, setPriorityFilter] =
        useState("ALL");

    useEffect(() => {

        fetchTasks();

    }, []);

    const fetchTasks = async () => {

        try {

            const response =
                await api.get("tasks/");

            console.log(response.data);

            setTasks(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.results || []
            );

        } catch (error) {

            console.log(error);

            setTasks([]);
        }
    };
    const updateStatus = async (
        id,
        status
    ) => {

        try {

            await api.patch(

                `tasks/${id}/`,

                { status }
            );

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };

    // FILTERS

    const filteredTasks =

        tasks.filter((task) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                task.title
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                task.description
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesPriority =

                priorityFilter === "ALL"

                ||

                task.priority ===
                priorityFilter;

            return (
                matchesSearch
                &&
                matchesPriority
            );
        });

    // TASK GROUPS

    const todoTasks =
        filteredTasks.filter(
            (task) =>
                task.status ===
                "TODO"
        );

    const progressTasks =
        filteredTasks.filter(
            (task) =>
                task.status ===
                "IN_PROGRESS"
        );

    const reviewTasks =
        filteredTasks.filter(
            (task) =>
                task.status ===
                "REVIEW"
        );

    const doneTasks =
        filteredTasks.filter(
            (task) =>
                task.status ===
                "DONE"
        );

    // STATS

    const totalTasks =
        tasks.length;

    const completedTasks =
        doneTasks.length;

    const progressCount =
        progressTasks.length;

    const overdueTasks =

        tasks.filter((task) => {

            return (
                new Date(
                    task.due_date
                ) < new Date()

                &&

                task.status !== "DONE"
            );
        }).length;

    // TASK CARD

    const renderTaskCard = (
        task,
        nextStatus,
        buttonText
    ) => (

        <div
            key={task.id}
            className="task-card"
        >

            {/* TOP */}

            <div className="task-card-top">

                <div className="task-avatar">

                    {
                        task.assigned_to_name
                            ?.charAt(0)
                    }

                </div>

                <div>

                    <h3>
                        {task.title}
                    </h3>

                    <p>
                        {
                            task.assigned_to_name
                        }
                    </p>

                </div>

            </div>

            {/* DESCRIPTION */}

            <p className="task-desc">

                {task.description}

            </p>

            {/* META */}

            <div className="task-meta">

                <span

                    className={
                        `priority-badge ${task.priority.toLowerCase()}`
                    }
                >

                    {task.priority}

                </span>

                <span className="due-date">

                    📅 {task.due_date}

                </span>

            </div>

            {/* ACTION */}

            {
                nextStatus && (

                    <button

                        className="task-action-btn"

                        onClick={() =>
                            updateStatus(
                                task.id,
                                nextStatus
                            )
                        }
                    >

                        {buttonText}

                    </button>

                )
            }

        </div>
    );

    return (

        <div className="tasks-page">

            {/* TOPBAR */}

            <div className="tasks-topbar">

                <div className="tasks-title-section">

                    <h1>
                        Task Management
                    </h1>

                    <p>
                        Track enterprise
                        workflow and team
                        productivity
                    </p>

                </div>

                <button

                    className="create-task-btn"

                    onClick={() =>
                        navigate(
                            "/tasks/create"
                        )
                    }
                >

                    + Create Task

                </button>

            </div>

            {/* STATS */}

            <div className="tasks-stats-grid">

                <div className="tasks-stat-card">

                    <div className="tasks-stat-icon">
                        📋
                    </div>

                    <h3>
                        Total Tasks
                    </h3>

                    <h2>
                        {totalTasks}
                    </h2>

                </div>

                <div className="tasks-stat-card">

                    <div className="tasks-stat-icon">
                        🚀
                    </div>

                    <h3>
                        In Progress
                    </h3>

                    <h2>
                        {progressCount}
                    </h2>

                </div>

                <div className="tasks-stat-card">

                    <div className="tasks-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Completed
                    </h3>

                    <h2>
                        {completedTasks}
                    </h2>

                </div>

                <div className="tasks-stat-card">

                    <div className="tasks-stat-icon">
                        ⚠️
                    </div>

                    <h3>
                        Overdue
                    </h3>

                    <h2>
                        {overdueTasks}
                    </h2>

                </div>

            </div>

            {/* FILTERS */}

            <div className="tasks-filter-bar">

                <div className="tasks-search">

                    <input

                        type="text"

                        placeholder="Search tasks..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="tasks-filter-select">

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

            </div>

            {/* BOARD */}

            <div className="kanban-board">

                {/* TODO */}

                <div className="kanban-column">

                    <h2>
                        Todo

                        <span>
                            {
                                todoTasks.length
                            }
                        </span>

                    </h2>

                    {
                        todoTasks.map(
                            (task) =>

                            renderTaskCard(
                                task,
                                "IN_PROGRESS",
                                "Start"
                            )
                        )
                    }

                </div>

                {/* PROGRESS */}

                <div className="kanban-column">

                    <h2>
                        In Progress

                        <span>
                            {
                                progressTasks.length
                            }
                        </span>

                    </h2>

                    {
                        progressTasks.map(
                            (task) =>

                            renderTaskCard(
                                task,
                                "REVIEW",
                                "Send Review"
                            )
                        )
                    }

                </div>

                {/* REVIEW */}

                <div className="kanban-column">

                    <h2>
                        Review

                        <span>
                            {
                                reviewTasks.length
                            }
                        </span>

                    </h2>

                    {
                        reviewTasks.map(
                            (task) =>

                            renderTaskCard(
                                task,
                                "DONE",
                                "Complete"
                            )
                        )
                    }

                </div>

                {/* DONE */}

                <div className="kanban-column">

                    <h2>
                        Done

                        <span>
                            {
                                doneTasks.length
                            }
                        </span>

                    </h2>

                    {
                        doneTasks.map(
                            (task) =>

                            renderTaskCard(
                                task,
                                null,
                                null
                            )
                        )
                    }

                </div>

            </div>

        </div>
    );
}

export default TasksPage;
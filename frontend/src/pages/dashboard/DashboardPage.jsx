import {
    useEffect,
    useState,
} from "react";

import {

    Users,
    Briefcase,
    TrendingUp,
    CheckCircle,
    ArrowUpRight,

} from "lucide-react";

import {

    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,

} from "recharts";

import api from "../../api/axios";

import "../../styles/DashboardPage.css";

function DashboardPage() {

    const username =
        localStorage.getItem("username");

    const role =
        localStorage.getItem("role");

    const [stats, setStats] =
        useState({

            employees: 0,
            projects: 0,
            leads: 0,
            attendance: 92,
        });

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard =
        async () => {

        try {

            const [

                employees,
                projects,
                leads,

            ] = await Promise.all([

                api.get("employees/"),
                api.get("projects/"),
                api.get("leads/"),

            ]);

            setStats({

                employees:
                    employees.data.length,

                projects:
                    projects.data.length,

                leads:
                    leads.data.length,

                attendance: 92,
            });

        } catch (error) {

            console.log(error);
        }
    };

    const employeeData = [

        {
            month: "Jan",
            employees: 12,
        },

        {
            month: "Feb",
            employees: 18,
        },

        {
            month: "Mar",
            employees: 24,
        },

        {
            month: "Apr",
            employees: 32,
        },

        {
            month: "May",
            employees: 44,
        },

        {
            month: "Jun",
            employees: 58,
        },
    ];

    const projectData = [

        {
            name: "Planning",
            value: 5,
        },

        {
            name: "In Progress",
            value: 12,
        },

        {
            name: "Completed",
            value: 18,
        },
    ];

    const COLORS = [

        "#facc15",
        "#2563eb",
        "#22c55e",
    ];

    const revenueData = [

        {
            month: "Jan",
            revenue: 4000,
        },

        {
            month: "Feb",
            revenue: 6500,
        },

        {
            month: "Mar",
            revenue: 8500,
        },

        {
            month: "Apr",
            revenue: 12000,
        },

        {
            month: "May",
            revenue: 15500,
        },

        {
            month: "Jun",
            revenue: 22000,
        },
    ];

    return (

        <div className="dashboard-page">

            {/* HERO */}

            <div className="dashboard-hero">

                <div>

                    <h1>

                        Welcome back,
                        {" "}
                        {username}
                        👋

                    </h1>

                    <p>

                        {role}
                        {" "}
                        • Enterprise Command Center

                    </p>

                </div>

                <div className="dashboard-date">

                    {
                        new Date()
                            .toDateString()
                    }

                </div>

            </div>

            {/* KPI */}

            <div className="dashboard-stats-grid">

                <div className="dashboard-stat-card">

                    <div className="stat-icon">

                        <Users size={28} />

                    </div>

                    <h3>
                        Employees
                    </h3>

                    <h2>
                        {stats.employees}
                    </h2>

                    <div className="kpi-trend positive">

                        <ArrowUpRight size={14} />

                        12.4%

                    </div>

                </div>

                <div className="dashboard-stat-card">

                    <div className="stat-icon">

                        <Briefcase size={28} />

                    </div>

                    <h3>
                        Projects
                    </h3>

                    <h2>
                        {stats.projects}
                    </h2>

                    <div className="kpi-trend positive">

                        <ArrowUpRight size={14} />

                        8.2%

                    </div>

                </div>

                <div className="dashboard-stat-card">

                    <div className="stat-icon">

                        <TrendingUp size={28} />

                    </div>

                    <h3>
                        Leads
                    </h3>

                    <h2>
                        {stats.leads}
                    </h2>

                    <div className="kpi-trend positive">

                        <ArrowUpRight size={14} />

                        16.8%

                    </div>

                </div>

                <div className="dashboard-stat-card">

                    <div className="stat-icon">

                        <CheckCircle size={28} />

                    </div>

                    <h3>
                        Attendance
                    </h3>

                    <h2>
                        {stats.attendance}%
                    </h2>

                    <div className="kpi-trend negative">

                        -2.1%

                    </div>

                </div>

            </div>

            {/* CHARTS */}

            <div className="dashboard-charts-grid">

                <div className="chart-card">

                    <h2>
                        Employee Growth
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <BarChart
                            data={employeeData}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                opacity={0.1}
                            />

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="employees"
                                radius={[10,10,0,0]}
                                fill="#2563eb"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                <div className="chart-card">

                    <h2>
                        Project Status
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <PieChart>

                            <Pie

                                data={projectData}

                                dataKey="value"

                                outerRadius={110}

                                label

                                isAnimationActive

                                animationDuration={1200}
                            >

                                {
                                    projectData.map(

                                        (
                                            entry,
                                            index
                                        ) => (

                                            <Cell

                                                key={index}

                                                fill={
                                                    COLORS[index]
                                                }
                                            />

                                        )
                                    )
                                }

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* REVENUE */}

            <div className="dashboard-section">

                <h2>
                    Revenue Forecast
                </h2>

                <ResponsiveContainer
                    width="100%"
                    height={340}
                >

                    <LineChart
                        data={revenueData}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                            opacity={0.1}
                        />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip />

                        <Line

                            type="monotone"

                            dataKey="revenue"

                            stroke="#2563eb"

                            strokeWidth={4}

                            dot={{ r: 6 }}

                            isAnimationActive

                            animationDuration={1400}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>

            {/* QUICK ACTIONS */}

            <div className="dashboard-section">

                <h2>
                    Quick Actions
                </h2>

                <div className="quick-actions-grid">

                    <button>
                        + Add Employee
                    </button>

                    <button>
                        + Create Project
                    </button>

                    <button>
                        + Add Lead
                    </button>

                    <button>
                        + Generate Report
                    </button>

                </div>

            </div>

            {/* ACTIVITIES */}

            <div className="dashboard-section">

                <h2>
                    Recent Activities
                </h2>

                <div className="activity-list">

                    <div className="activity-item">
                        New employee onboarded
                    </div>

                    <div className="activity-item">
                        AI generated sales report
                    </div>

                    <div className="activity-item">
                        Project moved to completed
                    </div>

                    <div className="activity-item">
                        Lead converted successfully
                    </div>

                </div>

            </div>

        </div>
    );
}

export default DashboardPage;
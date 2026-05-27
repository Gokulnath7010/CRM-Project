import {
    useEffect,
    useState,
} from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import api from "../api/axios";

import "../styles/DashboardPage.css";

function DashboardPage() {

    const username =
        localStorage.getItem(
            "username"
        );

    const role =
        localStorage.getItem(
            "role"
        );

    const [stats, setStats] =
        useState({

            employees: 0,

            projects: 0,

            leads: 0,

            attendance: 92,
        });

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData =
        async () => {

            try {

                const [

                    employees,

                    projects,

                    leads,

                ] = await Promise.all([

                    api.get(
                        "employees/"
                    ),

                    api.get(
                        "projects/"
                    ),

                    api.get(
                        "leads/"
                    ),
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

    const projectChartData = [

        {
            name: "Planning",
            value: 4,
        },

        {
            name: "In Progress",
            value: 7,
        },

        {
            name: "Completed",
            value: 12,
        },
    ];

    const COLORS = [

        "#facc15",

        "#3b82f6",

        "#4ade80",
    ];

    const employeeGrowthData = [

        {
            month: "Jan",
            employees: 10,
        },

        {
            month: "Feb",
            employees: 18,
        },

        {
            month: "Mar",
            employees: 26,
        },

        {
            month: "Apr",
            employees: 32,
        },

        {
            month: "May",
            employees: 41,
        },

        {
            month: "Jun",
            employees: 55,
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
                        • Enterprise Control Center

                    </p>

                </div>

                <div className="dashboard-date">

                    {
                        new Date()
                            .toDateString()
                    }

                </div>

            </div>

            {/* KPI CARDS */}

            <div className="dashboard-stats-grid">

                <div className="dashboard-stat-card">

                    <div className="stat-icon">
                        👥
                    </div>

                    <h3>
                        Employees
                    </h3>

                    <h2>
                        {stats.employees}
                    </h2>

                </div>

                <div className="dashboard-stat-card">

                    <div className="stat-icon">
                        📁
                    </div>

                    <h3>
                        Projects
                    </h3>

                    <h2>
                        {stats.projects}
                    </h2>

                </div>

                <div className="dashboard-stat-card">

                    <div className="stat-icon">
                        📈
                    </div>

                    <h3>
                        Leads
                    </h3>

                    <h2>
                        {stats.leads}
                    </h2>

                </div>

                <div className="dashboard-stat-card">

                    <div className="stat-icon">
                        ✅
                    </div>

                    <h3>
                        Attendance
                    </h3>

                    <h2>
                        {stats.attendance}%
                    </h2>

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
                        height={300}
                    >

                        <BarChart
                            data={
                                employeeGrowthData
                            }
                        >

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="employees"
                                radius={[8, 8, 0, 0]}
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
                        height={300}
                    >

                        <PieChart>

                            <Pie

                                data={
                                    projectChartData
                                }

                                dataKey="value"

                                outerRadius={110}

                                label
                            >

                                {
                                    projectChartData.map(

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

            {/* RECENT ACTIVITIES */}

            <div className="dashboard-section">

                <h2>
                    Recent Activities
                </h2>

                <div className="activity-list">

                    <div className="activity-item">
                        Hari updated attendance
                    </div>

                    <div className="activity-item">
                        New project created
                    </div>

                    <div className="activity-item">
                        Lead converted to customer
                    </div>

                    <div className="activity-item">
                        Payroll processed
                    </div>

                </div>

            </div>

        </div>
    );
}

export default DashboardPage;
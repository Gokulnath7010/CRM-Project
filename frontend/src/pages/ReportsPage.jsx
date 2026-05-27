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

import "../styles/ReportsPage.css";

function ReportsPage() {

    const [reports, setReports] = useState(null);

    useEffect(() => {

        fetchReports();

    }, []);

    const fetchReports = async () => {

        try {

            const response = await api.get(
                "reports/"
            );

            setReports(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    if (!reports) {

        return <div>Loading...</div>;
    }

    const analyticsData = [

        {
            name: "Customers",
            value: reports.total_customers,
        },

        {
            name: "Leads",
            value: reports.total_leads,
        },

        {
            name: "Employees",
            value: reports.total_employees,
        },
    ];

    const invoiceData = [

        {
            name: "Paid",
            value: reports.paid_invoices,
        },

        {
            name: "Pending",
            value: reports.pending_invoices,
        },

        {
            name: "Overdue",
            value: reports.overdue_invoices,
        },
    ];

    const COLORS = [
        "#2563eb",
        "#0ea5e9",
        "#f59e0b",
    ];

    return (

            <div className="reports-content">

              

                <div className="reports-container">

                    <div className="reports-header">

                        <h1 className="reports-title">
                            Business Analytics Dashboard
                        </h1>

                        <div className="reports-actions">

                            <a
                                href="http://127.0.0.1:8000/api/reports/pdf/"
                                target="_blank"
                                rel="noreferrer"
                                className="report-btn"
                            >
                                Export PDF
                            </a>

                            <a
                                href="http://127.0.0.1:8000/api/reports/excel/"
                                target="_blank"
                                rel="noreferrer"
                                className="report-btn"
                            >
                                Export Excel
                            </a>

                        </div>

                    </div>

                    <div className="reports-grid">

                        <div className="report-card">
                            <h2>Customers</h2>
                            <p>{reports.total_customers}</p>
                        </div>

                        <div className="report-card">
                            <h2>Leads</h2>
                            <p>{reports.total_leads}</p>
                        </div>

                        <div className="report-card">
                            <h2>Employees</h2>
                            <p>{reports.total_employees}</p>
                        </div>

                        <div className="report-card">
                            <h2>Revenue</h2>
                            <p>₹ {reports.total_revenue}</p>
                        </div>

                    </div>

                    <div className="charts-grid">

                        <div className="chart-card">

                            <h2>
                                Business Overview
                            </h2>

                            <ResponsiveContainer
                                width="100%"
                                height={300}
                            >

                                <BarChart
                                    data={analyticsData}
                                >

                                    <XAxis dataKey="name" />

                                    <YAxis />

                                    <Tooltip />

                                    <Bar
                                        dataKey="value"
                                        fill="#2563eb"
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                        <div className="chart-card">

                            <h2>
                                Invoice Analytics
                            </h2>

                            <ResponsiveContainer
                                width="100%"
                                height={300}
                            >

                                <PieChart>

                                    <Pie
                                        data={invoiceData}
                                        dataKey="value"
                                        outerRadius={100}
                                        label
                                    >

                                        {
                                            invoiceData.map(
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

                                            ))
                                        }

                                    </Pie>

                                    <Tooltip />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

            </div>

    );
}

export default ReportsPage;
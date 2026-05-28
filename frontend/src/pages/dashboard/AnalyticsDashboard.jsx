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
    LineChart,
    Line,

} from "recharts";

import api from "../../api/axios";

import "../../styles/AnalyticsDashboard.css";

function AnalyticsDashboard() {

    const [leads, setLeads] =
        useState([]);

    useEffect(() => {

        fetchAnalytics();

    }, []);

    const fetchAnalytics =
        async () => {

        try {

            const response =
                await api.get(
                    "analytics/dashboard/"
                );

            setLeads(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const totalRevenue =

        leads.reduce(

            (acc, lead) =>

                acc +

                Number(
                    lead.deal_value || 0
                ),

            0
        );

    const wonDeals =

        leads.filter(

            (lead) =>
                lead.stage === "WON"
        );

    const lostDeals =

        leads.filter(

            (lead) =>
                lead.stage === "LOST"
        );

    const conversionRate =

        leads.length

        ? (
            (
                wonDeals.length /
                leads.length
            ) * 100
        ).toFixed(1)

        : 0;

    const stageData = [

        "NEW",

        "QUALIFIED",

        "PROPOSAL",

        "NEGOTIATION",

        "WON",

        "LOST",

    ].map((stage) => ({

        name: stage,

        value:

            leads.filter(

                (lead) =>
                    lead.stage === stage
            ).length,
    }));

    const COLORS = [

        "#2563eb",

        "#3b82f6",

        "#6366f1",

        "#8b5cf6",

        "#22c55e",

        "#ef4444",
    ];

    const monthlyData = [

        {
            month: "Jan",
            sales: 4000,
        },

        {
            month: "Feb",
            sales: 7000,
        },

        {
            month: "Mar",
            sales: 5000,
        },

        {
            month: "Apr",
            sales: 9000,
        },

        {
            month: "May",
            sales: 12000,
        },

        {
            month: "Jun",
            sales: 15000,
        },
    ];

    return (

        <div className="analytics-page">

            <div className="analytics-header">

                <h1>
                    Analytics Dashboard
                </h1>

                <p>
                    Enterprise sales and CRM insights
                </p>

            </div>

            {/* KPI */}

            <div className="analytics-kpi-grid">

                <div className="analytics-kpi-card">

                    <h3>
                        Total Leads
                    </h3>

                    <h2>
                        {leads.length}
                    </h2>

                </div>

                <div className="analytics-kpi-card">

                    <h3>
                        Won Deals
                    </h3>

                    <h2>
                        {wonDeals.length}
                    </h2>

                </div>

                <div className="analytics-kpi-card">

                    <h3>
                        Lost Deals
                    </h3>

                    <h2>
                        {lostDeals.length}
                    </h2>

                </div>

                <div className="analytics-kpi-card">

                    <h3>
                        Revenue
                    </h3>

                    <h2>

                        ₹

                        {
                            totalRevenue.toLocaleString()
                        }

                    </h2>

                </div>

                <div className="analytics-kpi-card">

                    <h3>
                        Conversion Rate
                    </h3>

                    <h2>
                        {conversionRate}%
                    </h2>

                </div>

            </div>

            {/* CHARTS */}

            <div className="analytics-grid">

                {/* BAR */}

                <div className="analytics-chart-card">

                    <h2>
                        Pipeline Overview
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <BarChart
                            data={stageData}
                        >

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="value"
                                radius={[8,8,0,0]}
                                fill="#2563eb"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* PIE */}

                <div className="analytics-chart-card">

                    <h2>
                        Lead Distribution
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <PieChart>

                            <Pie

                                data={stageData}

                                dataKey="value"

                                outerRadius={100}
                            >

                                {

                                    stageData.map(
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

                {/* LINE */}

                <div className="analytics-chart-card analytics-wide-card">

                    <h2>
                        Monthly Revenue Forecast
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <LineChart
                            data={monthlyData}
                        >

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Line

                                type="monotone"

                                dataKey="sales"

                                stroke="#2563eb"

                                strokeWidth={4}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>
    );
}

export default AnalyticsDashboard;
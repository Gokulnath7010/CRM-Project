import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/FinancePage.css";

function FinancePage() {

    const navigate =
        useNavigate();

    const [invoices, setInvoices] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    useEffect(() => {

        fetchInvoices();

    }, []);

    const fetchInvoices = async () => {

        try {

            const response =
                await api.get(
                    "finance/"
                );

            setInvoices(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    // FILTERS

    const filteredInvoices =

        invoices.filter((invoice) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                invoice.customer_name
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                invoice.invoice_number
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesStatus =

                statusFilter === "ALL"

                ||

                invoice.status ===
                statusFilter;

            return (
                matchesSearch
                &&
                matchesStatus
            );
        });

    // STATS

    const totalRevenue =

        invoices.reduce(
            (sum, invoice) =>

                sum +
                Number(invoice.total || 0),

            0
        );

    const paidInvoices =

        invoices.filter(
            (invoice) =>
                invoice.status ===
                "PAID"
        ).length;

    const pendingInvoices =

        invoices.filter(
            (invoice) =>
                invoice.status ===
                "PENDING"
        ).length;

    const overdueInvoices =

        invoices.filter(
            (invoice) =>
                invoice.status ===
                "OVERDUE"
        ).length;

    return (

        <div className="finance-page">

            {/* TOPBAR */}

            <div className="finance-topbar">

                <div className="finance-title-section">

                    <h1>
                        Finance Center
                    </h1>

                    <p>
                        Manage invoices,
                        payments, and revenue
                        operations
                    </p>

                </div>

                <button

                    className="create-invoice-btn"

                    onClick={() =>
                        navigate(
                            "/finance/create"
                        )
                    }
                >

                    + Create Invoice

                </button>

            </div>

            {/* KPI */}

            <div className="finance-stats-grid">

                <div className="finance-stat-card">

                    <div className="finance-stat-icon">
                        💰
                    </div>

                    <h3>
                        Total Revenue
                    </h3>

                    <h2>
                        ₹
                        {totalRevenue.toLocaleString()}
                    </h2>

                </div>

                <div className="finance-stat-card">

                    <div className="finance-stat-icon">
                        📩
                    </div>

                    <h3>
                        Pending Payments
                    </h3>

                    <h2>
                        {pendingInvoices}
                    </h2>

                </div>

                <div className="finance-stat-card">

                    <div className="finance-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Paid Invoices
                    </h3>

                    <h2>
                        {paidInvoices}
                    </h2>

                </div>

                <div className="finance-stat-card">

                    <div className="finance-stat-icon">
                        ⚠️
                    </div>

                    <h3>
                        Overdue
                    </h3>

                    <h2>
                        {overdueInvoices}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="finance-filter-bar">

                <div className="finance-search">

                    <input

                        type="text"

                        placeholder="Search invoices..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="finance-filter-select">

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

                        <option value="PAID">
                            PAID
                        </option>

                        <option value="PENDING">
                            PENDING
                        </option>

                        <option value="OVERDUE">
                            OVERDUE
                        </option>

                    </select>

                </div>

            </div>

            {/* GRID */}

            <div className="finance-grid">

                {
                    filteredInvoices.length > 0 ? (

                        filteredInvoices.map(
                            (invoice) => (

                                <div

                                    key={invoice.id}

                                    className="finance-card"
                                >

                                    {/* TOP */}

                                    <div className="finance-card-top">

                                        <div className="finance-avatar">

                                            {
                                                invoice.customer_name
                                                    ?.charAt(0)
                                            }

                                        </div>

                                        <div>

                                            <h2>

                                                {
                                                    invoice.invoice_number
                                                }

                                            </h2>

                                            <p>

                                                {
                                                    invoice.customer_name
                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {/* DETAILS */}

                                    <div className="finance-details">

                                        <div>

                                            Amount:
                                            {" "}
                                            ₹
                                            {
                                                invoice.amount
                                            }

                                        </div>

                                        <div>

                                            GST:
                                            {" "}
                                            {
                                                invoice.gst_percentage
                                            }%

                                        </div>

                                        <div>

                                            Total:
                                            {" "}
                                            ₹
                                            {
                                                invoice.total
                                            }

                                        </div>

                                        <div>

                                            Due:
                                            {" "}
                                            {
                                                invoice.due_date
                                            }

                                        </div>

                                    </div>

                                    {/* FOOTER */}

                                    <div className="finance-footer">

                                        <span

                                            className={
                                                `finance-status ${invoice.status.toLowerCase()}`
                                            }
                                        >

                                            {
                                                invoice.status
                                            }

                                        </span>

                                    </div>

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-finance-data">

                            No invoices found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default FinancePage;
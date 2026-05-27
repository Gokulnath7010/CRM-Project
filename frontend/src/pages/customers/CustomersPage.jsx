import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CustomersPage.css";

function CustomersPage() {

    const navigate =
        useNavigate();

    const [customers, setCustomers] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    useEffect(() => {

        fetchCustomers();

    }, []);

    const fetchCustomers = async () => {

        try {

            const token =
                localStorage.getItem(
                    "access"
                );

            const response =
                await api.get(
                    "customers/",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

            setCustomers(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    // FILTER

    const filteredCustomers =

        customers.filter((customer) => {

            const text =
                search.toLowerCase();

            const matchesSearch =

                customer.customer_name
                    ?.toLowerCase()
                    .includes(text)

                ||

                customer.email
                    ?.toLowerCase()
                    .includes(text);

            const matchesStatus =

                statusFilter === "ALL"

                ||

                customer.status ===
                statusFilter;

            return (
                matchesSearch
                &&
                matchesStatus
            );
        });

    // STATS

    const totalCustomers =
        customers.length;

    const activeCustomers =

        customers.filter(
            (customer) =>
                customer.status ===
                "ACTIVE"
        ).length;

    const inactiveCustomers =

        customers.filter(
            (customer) =>
                customer.status ===
                "INACTIVE"
        ).length;

    const industries =

        [
            ...new Set(
                customers.map(
                    (customer) =>
                        customer.industry
                )
            ),
        ].length;

    return (

        <div className="customers-page">

            {/* TOPBAR */}

            <div className="customers-topbar">

                <div className="customers-title-section">

                    <h1>
                        Customer Center
                    </h1>

                    <p>
                        Manage customer
                        relationships and
                        business operations
                    </p>

                </div>

                <button

                    className="create-customer-btn"

                    onClick={() =>
                        navigate(
                            "/customers/create"
                        )
                    }
                >

                    + Add Customer

                </button>

            </div>

            {/* KPI */}

            <div className="customers-stats-grid">

                <div className="customers-stat-card">

                    <div className="customers-stat-icon">
                        👥
                    </div>

                    <h3>
                        Total Customers
                    </h3>

                    <h2>
                        {totalCustomers}
                    </h2>

                </div>

                <div className="customers-stat-card">

                    <div className="customers-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Active Customers
                    </h3>

                    <h2>
                        {activeCustomers}
                    </h2>

                </div>

                <div className="customers-stat-card">

                    <div className="customers-stat-icon">
                        ❌
                    </div>

                    <h3>
                        Inactive Customers
                    </h3>

                    <h2>
                        {inactiveCustomers}
                    </h2>

                </div>

                <div className="customers-stat-card">

                    <div className="customers-stat-icon">
                        🏢
                    </div>

                    <h3>
                        Industries
                    </h3>

                    <h2>
                        {industries}
                    </h2>

                </div>

            </div>

            {/* FILTER */}

            <div className="customers-filter-bar">

                <div className="customers-search">

                    <input

                        type="text"

                        placeholder="Search customers..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="customers-filter-select">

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

                        <option value="NEW">
                            NEW
                        </option>

                        <option value="ACTIVE">
                            ACTIVE
                        </option>

                        <option value="INACTIVE">
                            INACTIVE
                        </option>

                    </select>

                </div>

            </div>

            {/* GRID */}

            <div className="customers-grid">

                {
                    filteredCustomers.length > 0 ? (

                        filteredCustomers.map(
                            (customer) => (

                                <div

                                    key={customer.id}

                                    className="customer-card"
                                >

                                    {/* TOP */}

                                    <div className="customer-card-top">

                                        <div className="customer-avatar">

                                            {
                                                customer.customer_name
                                                    ?.charAt(0)
                                            }

                                        </div>

                                        <div>

                                            <h2>

                                                {
                                                    customer.customer_name
                                                }

                                            </h2>

                                            <p>
                                                {
                                                    customer.email
                                                }
                                            </p>

                                        </div>

                                    </div>

                                    {/* DETAILS */}

                                    <div className="customer-details">

                                        <div>

                                            📞
                                            {" "}

                                            {
                                                customer.phone
                                            }

                                        </div>

                                        <div>

                                            🏢
                                            {" "}

                                            {
                                                customer.industry
                                            }

                                        </div>

                                    </div>

                                    {/* FOOTER */}

                                    <div className="customer-footer">

                                        <span

                                            className={
                                                `customer-status ${customer.status.toLowerCase()}`
                                            }
                                        >

                                            {
                                                customer.status
                                            }

                                        </span>

                                    </div>

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-customers">

                            No customers found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default CustomersPage;
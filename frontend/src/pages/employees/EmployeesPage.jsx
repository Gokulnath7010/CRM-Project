import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/EmployeesPage.css";

function EmployeesPage() {

    const navigate =
        useNavigate();

    const [employees, setEmployees] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [departmentFilter, setDepartmentFilter] =
        useState("ALL");

    useEffect(() => {

        fetchEmployees();

    }, []);

    const fetchEmployees = async () => {

        try {

            const response =
                await api.get(
                    "employees/"
                );

            setEmployees(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const filteredEmployees =

        employees.filter((employee) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                employee.employee_name
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                employee.email
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                employee.department
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                employee.designation
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesDepartment =

                departmentFilter === "ALL"

                ||

                employee.department ===
                departmentFilter;

            return (
                matchesSearch
                &&
                matchesDepartment
            );
        });

    const totalEmployees =
        employees.length;

    const activeEmployees =

        employees.filter(
            (e) => e.is_active
        ).length;

    const departments =

        new Set(

            employees.map(
                (e) => e.department
            )

        ).size;

    const newJoins =

        employees.filter((employee) => {

            const joiningDate =
                new Date(
                    employee.joining_date
                );

            const today =
                new Date();

            const diffDays =

                (
                    today - joiningDate
                )

                /

                (
                    1000
                    * 60
                    * 60
                    * 24
                );

            return diffDays <= 30;

        }).length;

    return (

        <div className="employees-page">

            {/* TOPBAR */}

            <div className="employees-topbar">

                <div className="employees-title-section">

                    <h1>
                        Employee Management
                    </h1>

                    <p>
                        Manage workforce,
                        departments and
                        employee records
                    </p>

                </div>

                <button

                    className="add-employee-btn"

                    onClick={() =>
                        navigate(
                            "/employees/create"
                        )
                    }
                >

                    + Add Employee

                </button>

            </div>

            {/* STATS */}

            <div className="employee-stats-grid">

                <div className="employee-stat-card">

                    <div className="employee-stat-icon">
                        👥
                    </div>

                    <h3>
                        Total Employees
                    </h3>

                    <h2>
                        {totalEmployees}
                    </h2>

                </div>

                <div className="employee-stat-card">

                    <div className="employee-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Active Employees
                    </h3>

                    <h2>
                        {activeEmployees}
                    </h2>

                </div>

                <div className="employee-stat-card">

                    <div className="employee-stat-icon">
                        🏢
                    </div>

                    <h3>
                        Departments
                    </h3>

                    <h2>
                        {departments}
                    </h2>

                </div>

                <div className="employee-stat-card">

                    <div className="employee-stat-icon">
                        🚀
                    </div>

                    <h3>
                        New Joins
                    </h3>

                    <h2>
                        {newJoins}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="employees-filter-bar">

                <div className="employees-search">

                    <input

                        type="text"

                        placeholder="Search employees..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="employees-filter-select">

                    <select

                        value={departmentFilter}

                        onChange={(e) =>
                            setDepartmentFilter(
                                e.target.value
                            )
                        }
                    >

                        <option value="ALL">
                            All Departments
                        </option>

                        <option value="HR">
                            HR
                        </option>

                        <option value="SALES">
                            Sales
                        </option>

                        <option value="IT">
                            IT
                        </option>

                        <option value="SUPPORT">
                            Support
                        </option>

                        <option value="MARKETING">
                            Marketing
                        </option>

                    </select>

                </div>

                <div className="employee-export-buttons">

                    <a
                        href="http://127.0.0.1:8000/api/reports/employees/excel/"
                        target="_blank"
                        rel="noreferrer"
                    >

                        <button>
                            Export Excel
                        </button>

                    </a>

                    <a
                        href="http://127.0.0.1:8000/api/reports/employees/pdf/"
                        target="_blank"
                        rel="noreferrer"
                    >

                        <button>
                            Export PDF
                        </button>

                    </a>

                </div>

            </div>

            {/* EMPLOYEE GRID */}

            <div className="employees-grid">

                {
                    filteredEmployees.length > 0 ? (

                        filteredEmployees.map((employee) => (

                            <div
                                key={employee.id}
                                className="employee-card"
                            >

                                <div className="employee-card-top">

                                    {
                                        employee.profile_image ? (

                                            <img

                                                src={`http://127.0.0.1:8000${employee.profile_image}`}

                                                alt="profile"

                                                className="employee-avatar"
                                            />

                                        ) : (

                                            <div className="employee-avatar-placeholder">

                                                {
                                                    employee.employee_name
                                                        ?.charAt(0)
                                                }

                                            </div>

                                        )
                                    }

                                    <div>

                                        <h2>
                                            {
                                                employee.employee_name
                                            }
                                        </h2>

                                        <p>
                                            {
                                                employee.designation
                                            }
                                        </p>

                                    </div>

                                </div>

                                <div className="employee-info">

                                    <div>
                                        📧 {employee.email}
                                    </div>

                                    <div>
                                        📞 {employee.phone}
                                    </div>

                                    <div>
                                        🏢 {employee.department}
                                    </div>

                                    <div>
                                        💰 ₹ {employee.salary}
                                    </div>

                                </div>

                                <div className="employee-card-footer">

                                    <span
                                        className={
                                            employee.is_active
                                                ? "employee-status active"
                                                : "employee-status inactive"
                                        }
                                    >

                                        {
                                            employee.is_active
                                                ? "Active"
                                                : "Inactive"
                                        }

                                    </span>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="no-employees">

                            No employees found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default EmployeesPage;
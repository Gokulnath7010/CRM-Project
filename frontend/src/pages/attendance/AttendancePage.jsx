import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/AttendancePage.css";

function AttendancePage() {

    const navigate =
        useNavigate();

    const [attendance, setAttendance] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    useEffect(() => {

        fetchAttendance();

    }, []);

    const fetchAttendance = async () => {

        try {

            const response =
                await api.get(
                    "attendance/"
                );

            setAttendance(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    // FILTERS

    const filteredAttendance =

        attendance.filter((record) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                record.employee_name
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                record.status
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesStatus =

                statusFilter === "ALL"

                ||

                record.status ===
                statusFilter;

            return (
                matchesSearch
                &&
                matchesStatus
            );
        });

    // STATS

    const totalEmployees =
        attendance.length;

    const presentEmployees =

        attendance.filter(
            (record) =>
                record.status ===
                "PRESENT"
        ).length;

    const absentEmployees =

        attendance.filter(
            (record) =>
                record.status ===
                "ABSENT"
        ).length;

    const leaveEmployees =

        attendance.filter(
            (record) =>
                record.status ===
                "LEAVE"
        ).length;

    // WORK DURATION

    const calculateDuration = (
        checkIn,
        checkOut
    ) => {

        if (!checkIn || !checkOut)
            return "--";

        const start =
            new Date(
                `2024-01-01T${checkIn}`
            );

        const end =
            new Date(
                `2024-01-01T${checkOut}`
            );

        const diff =
            (end - start)
            /
            (1000 * 60 * 60);

        return `${diff.toFixed(1)} hrs`;
    };

    return (

        <div className="attendance-page">

            {/* TOPBAR */}

            <div className="attendance-topbar">

                <div className="attendance-title-section">

                    <h1>
                        Attendance Management
                    </h1>

                    <p>
                        Track employee attendance
                        and workforce activity
                    </p>

                </div>

                <button

                    className="mark-attendance-btn"

                    onClick={() =>
                        navigate(
                            "/attendance/mark"
                        )
                    }
                >

                    + Mark Attendance

                </button>

            </div>

            {/* STATS */}

            <div className="attendance-stats-grid">

                <div className="attendance-stat-card">

                    <div className="attendance-stat-icon">
                        👥
                    </div>

                    <h3>
                        Total Records
                    </h3>

                    <h2>
                        {totalEmployees}
                    </h2>

                </div>

                <div className="attendance-stat-card">

                    <div className="attendance-stat-icon">
                        ✅
                    </div>

                    <h3>
                        Present
                    </h3>

                    <h2>
                        {presentEmployees}
                    </h2>

                </div>

                <div className="attendance-stat-card">

                    <div className="attendance-stat-icon">
                        ❌
                    </div>

                    <h3>
                        Absent
                    </h3>

                    <h2>
                        {absentEmployees}
                    </h2>

                </div>

                <div className="attendance-stat-card">

                    <div className="attendance-stat-icon">
                        🌴
                    </div>

                    <h3>
                        Leave
                    </h3>

                    <h2>
                        {leaveEmployees}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="attendance-filter-bar">

                <div className="attendance-search">

                    <input

                        type="text"

                        placeholder="Search employee..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="attendance-filter-select">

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

                        <option value="PRESENT">
                            PRESENT
                        </option>

                        <option value="ABSENT">
                            ABSENT
                        </option>

                        <option value="HALF_DAY">
                            HALF DAY
                        </option>

                        <option value="LEAVE">
                            LEAVE
                        </option>

                    </select>

                </div>

            </div>

            {/* ATTENDANCE GRID */}

            <div className="attendance-grid">

                {
                    filteredAttendance.length > 0 ? (

                        filteredAttendance.map((record) => (

                            <div
                                key={record.id}
                                className="attendance-card"
                            >

                                {/* TOP */}

                                <div className="attendance-card-top">

                                    <div className="attendance-avatar">

                                        {
                                            record.employee_name
                                                ?.charAt(0)
                                        }

                                    </div>

                                    <div>

                                        <h2>
                                            {
                                                record.employee_name
                                            }
                                        </h2>

                                        <p>
                                            {
                                                record.attendance_date
                                            }
                                        </p>

                                    </div>

                                </div>

                                {/* INFO */}

                                <div className="attendance-info">

                                    <div>
                                        🕘 Check In:
                                        {" "}
                                        {
                                            record.check_in
                                                || "--"
                                        }
                                    </div>

                                    <div>
                                        🕔 Check Out:
                                        {" "}
                                        {
                                            record.check_out
                                                || "--"
                                        }
                                    </div>

                                    <div>
                                        ⏳ Duration:
                                        {" "}
                                        {
                                            calculateDuration(

                                                record.check_in,

                                                record.check_out
                                            )
                                        }
                                    </div>

                                </div>

                                {/* FOOTER */}

                                <div className="attendance-footer">

                                    <span

                                        className={
                                            `attendance-status ${record.status.toLowerCase()}`
                                        }
                                    >

                                        {
                                            record.status
                                        }

                                    </span>

                                </div>

                                {/* REMARKS */}

                                {
                                    record.remarks && (

                                        <div className="attendance-remarks">

                                            {
                                                record.remarks
                                            }

                                        </div>

                                    )
                                }

                            </div>

                        ))

                    ) : (

                        <div className="no-attendance">

                            No attendance records found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default AttendancePage;
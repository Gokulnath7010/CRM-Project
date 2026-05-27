import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/MarkAttendancePage.css";

function MarkAttendancePage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({

            employee: "",

            attendance_date: "",

            status: "PRESENT",

            check_in: "",

            check_out: "",

            remarks: "",
        });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await api.post(
                "attendance/",
                formData
            );

            navigate("/attendance");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="mark-attendance-page">

            <div className="mark-attendance-container">

                {/* HEADER */}

                <div className="mark-attendance-header">

                    <h1>
                        Mark Attendance
                    </h1>

                    <p>
                        Track workforce
                        attendance and
                        daily activity
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="mark-attendance-form"
                >

                    <div className="attendance-form-grid">

                        {/* EMPLOYEE */}

                        <div className="attendance-field">

                            <label>
                                Employee ID
                            </label>

                            <input
                                type="text"
                                name="employee"
                                placeholder="Enter employee ID"
                                value={
                                    formData.employee
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* DATE */}

                        <div className="attendance-field">

                            <label>
                                Attendance Date
                            </label>

                            <input
                                type="date"
                                name="attendance_date"
                                value={
                                    formData.attendance_date
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* STATUS */}

                        <div className="attendance-field">

                            <label>
                                Status
                            </label>

                            <select
                                name="status"
                                value={
                                    formData.status
                                }
                                onChange={handleChange}
                            >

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

                        {/* CHECK IN */}

                        <div className="attendance-field">

                            <label>
                                Check In
                            </label>

                            <input
                                type="time"
                                name="check_in"
                                value={
                                    formData.check_in
                                }
                                onChange={handleChange}
                            />

                        </div>

                        {/* CHECK OUT */}

                        <div className="attendance-field">

                            <label>
                                Check Out
                            </label>

                            <input
                                type="time"
                                name="check_out"
                                value={
                                    formData.check_out
                                }
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    {/* REMARKS */}

                    <div className="attendance-field attendance-full-width">

                        <label>
                            Remarks
                        </label>

                        <textarea
                            name="remarks"
                            placeholder="Add attendance remarks..."
                            value={
                                formData.remarks
                            }
                            onChange={handleChange}
                            rows="5"
                        />

                    </div>

                    {/* ACTIONS */}

                    <div className="attendance-actions">

                        <button

                            type="button"

                            className="cancel-attendance-btn"

                            onClick={() =>
                                navigate(
                                    "/attendance"
                                )
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="mark-attendance-submit-btn"
                        >

                            {
                                loading

                                ? "Saving..."

                                : "Mark Attendance"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default MarkAttendancePage;
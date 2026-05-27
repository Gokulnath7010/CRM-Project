import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateEmployeePage.css";

function CreateEmployeePage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({

            employee_name: "",

            email: "",

            phone: "",

            department: "IT",

            designation: "",

            salary: "",

            joining_date: "",

            is_active: true,
        });

    const [profileImage, setProfileImage] =
        useState(null);

    const handleChange = (e) => {

        const {
            name,
            value,
            type,
            checked,
        } = e.target;

        setFormData({

            ...formData,

            [name]:

                type === "checkbox"

                ? checked

                : value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data =
                new FormData();

            Object.keys(formData)
                .forEach((key) => {

                    data.append(
                        key,
                        formData[key]
                    );
                });

            if (profileImage) {

                data.append(
                    "profile_image",
                    profileImage
                );
            }

            await api.post(
                "employees/",
                data,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

            navigate("/employees");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="create-employee-page">

            <div className="create-employee-container">

                {/* HEADER */}

                <div className="create-employee-header">

                    <h1>
                        Create Employee
                    </h1>

                    <p>
                        Add and manage
                        workforce profiles
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="create-employee-form"
                >

                    <div className="employee-grid">

                        {/* NAME */}

                        <div className="employee-field">

                            <label>
                                Employee Name
                            </label>

                            <input
                                type="text"
                                name="employee_name"
                                placeholder="Enter employee name"
                                value={
                                    formData.employee_name
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* EMAIL */}

                        <div className="employee-field">

                            <label>
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={
                                    formData.email
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* PHONE */}

                        <div className="employee-field">

                            <label>
                                Phone
                            </label>

                            <input
                                type="text"
                                name="phone"
                                placeholder="Enter phone number"
                                value={
                                    formData.phone
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* DEPARTMENT */}

                        <div className="employee-field">

                            <label>
                                Department
                            </label>

                            <select
                                name="department"
                                value={
                                    formData.department
                                }
                                onChange={handleChange}
                            >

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

                        {/* DESIGNATION */}

                        <div className="employee-field">

                            <label>
                                Designation
                            </label>

                            <input
                                type="text"
                                name="designation"
                                placeholder="Enter designation"
                                value={
                                    formData.designation
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* SALARY */}

                        <div className="employee-field">

                            <label>
                                Salary
                            </label>

                            <input
                                type="number"
                                name="salary"
                                placeholder="Enter salary"
                                value={
                                    formData.salary
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* JOINING DATE */}

                        <div className="employee-field">

                            <label>
                                Joining Date
                            </label>

                            <input
                                type="date"
                                name="joining_date"
                                value={
                                    formData.joining_date
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* PROFILE */}

                        <div className="employee-field">

                            <label>
                                Profile Image
                            </label>

                            <input
                                type="file"
                                onChange={(e) =>
                                    setProfileImage(
                                        e.target.files[0]
                                    )
                                }
                            />

                        </div>

                    </div>

                    {/* ACTIVE */}

                    <div className="employee-checkbox">

                        <input
                            type="checkbox"
                            name="is_active"
                            checked={
                                formData.is_active
                            }
                            onChange={handleChange}
                        />

                        <label>
                            Active Employee
                        </label>

                    </div>

                    {/* ACTIONS */}

                    <div className="employee-actions">

                        <button

                            type="button"

                            className="cancel-employee-btn"

                            onClick={() =>
                                navigate(
                                    "/employees"
                                )
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="create-employee-submit-btn"
                        >

                            {
                                loading

                                ? "Creating..."

                                : "Create Employee"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateEmployeePage;
import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateTaskPage.css";

function CreateTaskPage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({

            title: "",

            description: "",

            assigned_to: "",

            priority: "MEDIUM",

            status: "TODO",

            due_date: "",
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
                "tasks/",
                formData
            );

            navigate("/tasks");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="create-task-page">

            <div className="create-task-container">

                {/* HEADER */}

                <div className="create-task-header">

                    <h1>
                        Create Task
                    </h1>

                    <p>
                        Assign and manage
                        enterprise workflow
                        tasks
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="create-task-form"
                >

                    <div className="task-grid">

                        {/* TITLE */}

                        <div className="task-field">

                            <label>
                                Task Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                placeholder="Enter task title"
                                value={
                                    formData.title
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* ASSIGNED */}

                        <div className="task-field">

                            <label>
                                Assigned To
                            </label>

                            <input
                                type="text"
                                name="assigned_to"
                                placeholder="Enter employee/user ID"
                                value={
                                    formData.assigned_to
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* PRIORITY */}

                        <div className="task-field">

                            <label>
                                Priority
                            </label>

                            <select
                                name="priority"
                                value={
                                    formData.priority
                                }
                                onChange={handleChange}
                            >

                                <option value="LOW">
                                    LOW
                                </option>

                                <option value="MEDIUM">
                                    MEDIUM
                                </option>

                                <option value="HIGH">
                                    HIGH
                                </option>

                            </select>

                        </div>

                        {/* STATUS */}

                        <div className="task-field">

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

                                <option value="TODO">
                                    TODO
                                </option>

                                <option value="IN_PROGRESS">
                                    IN PROGRESS
                                </option>

                                <option value="REVIEW">
                                    REVIEW
                                </option>

                                <option value="DONE">
                                    DONE
                                </option>

                            </select>

                        </div>

                        {/* DUE DATE */}

                        <div className="task-field">

                            <label>
                                Due Date
                            </label>

                            <input
                                type="date"
                                name="due_date"
                                value={
                                    formData.due_date
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                    </div>

                    {/* DESCRIPTION */}

                    <div className="task-field task-full-width">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            placeholder="Enter task description..."
                            rows="6"
                            value={
                                formData.description
                            }
                            onChange={handleChange}
                            required
                        />

                    </div>

                    {/* ACTIONS */}

                    <div className="task-actions">

                        <button

                            type="button"

                            className="cancel-task-btn"

                            onClick={() =>
                                navigate(
                                    "/tasks"
                                )
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="create-task-submit-btn"
                        >

                            {
                                loading

                                ? "Creating..."

                                : "Create Task"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateTaskPage;
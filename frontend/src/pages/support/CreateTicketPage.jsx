import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateTicketPage.css";

function CreateTicketPage() {

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            issue_title: "",

            customer_name: "",

            description: "",

            priority: "MEDIUM",

            status: "OPEN",
        });

    const [loading, setLoading] =
        useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            await api.post(
                "support/",
                formData
            );

            navigate("/support");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="create-ticket-page">

            <div className="create-ticket-container">

                <div className="create-ticket-header">

                    <h1>
                        Create Support Ticket
                    </h1>

                    <p>
                        Register and manage
                        customer support requests
                    </p>

                </div>

                <form
                    className="create-ticket-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">

                        <label>
                            Issue Title
                        </label>

                        <input
                            type="text"
                            name="issue_title"
                            value={formData.issue_title}
                            onChange={handleChange}
                            placeholder="Enter issue title"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>
                            Customer Name
                        </label>

                        <input
                            type="text"
                            name="customer_name"
                            value={formData.customer_name}
                            onChange={handleChange}
                            placeholder="Enter customer name"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the issue"
                            rows="5"
                            required
                        />

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>
                                Priority
                            </label>

                            <select
                                name="priority"
                                value={formData.priority}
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

                        <div className="form-group">

                            <label>
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

                                <option value="OPEN">
                                    OPEN
                                </option>

                                <option value="IN_PROGRESS">
                                    IN PROGRESS
                                </option>

                                <option value="RESOLVED">
                                    RESOLVED
                                </option>

                            </select>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="submit-ticket-btn"
                    >

                        {
                            loading
                                ? "Creating..."
                                : "Create Ticket"
                        }

                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateTicketPage;
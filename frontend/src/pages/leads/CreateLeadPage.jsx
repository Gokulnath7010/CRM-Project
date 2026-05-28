import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import api from "../../api/axios";

import "../../styles/CreateLeadPage.css";

function CreateLeadPage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({

            name: "",

            email: "",

            phone: "",

            company: "",

            source: "",

            status: "NEW",

            stage: "NEW",

            deal_value: "",

            notes: "",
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
                "leads/",
                formData
            );

            navigate("/leads");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="create-lead-page">

            <div className="create-lead-container">

                {/* HEADER */}

                <div className="create-lead-header">

                    <h1>
                        Create Lead
                    </h1>

                    <p>
                        Add and manage
                        potential business
                        opportunities
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="create-lead-form"
                >

                    <div className="lead-grid">

                        {/* NAME */}

                        <div className="lead-field">

                            <label>
                                Lead Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter lead name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* EMAIL */}

                        <div className="lead-field">

                            <label>
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* PHONE */}

                        <div className="lead-field">

                            <label>
                                Phone
                            </label>

                            <input
                                type="text"
                                name="phone"
                                placeholder="Enter phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* COMPANY */}

                        <div className="lead-field">

                            <label>
                                Company
                            </label>

                            <input
                                type="text"
                                name="company"
                                placeholder="Enter company"
                                value={formData.company}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* SOURCE */}

                        <div className="lead-field">

                            <label>
                                Lead Source
                            </label>

                            <input
                                type="text"
                                name="source"
                                placeholder="LinkedIn / Website / Referral"
                                value={formData.source}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* STATUS */}

                        <div className="lead-field">

                            <label>
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

                                <option value="NEW">
                                    NEW
                                </option>

                                <option value="CONTACTED">
                                    CONTACTED
                                </option>

                                <option value="QUALIFIED">
                                    QUALIFIED
                                </option>

                                <option value="WON">
                                    WON
                                </option>

                                <option value="LOST">
                                    LOST
                                </option>

                            </select>

                        </div>

                        {/* STAGE */}

                        <div className="lead-field">

                            <label>
                                Pipeline Stage
                            </label>

                            <select
                                name="stage"
                                value={formData.stage}
                                onChange={handleChange}
                            >

                                <option value="NEW">
                                    NEW
                                </option>

                                <option value="QUALIFIED">
                                    QUALIFIED
                                </option>

                                <option value="PROPOSAL">
                                    PROPOSAL
                                </option>

                                <option value="NEGOTIATION">
                                    NEGOTIATION
                                </option>

                                <option value="WON">
                                    WON
                                </option>

                                <option value="LOST">
                                    LOST
                                </option>

                            </select>

                        </div>

                        {/* DEAL VALUE */}

                        <div className="lead-field">

                            <label>
                                Deal Value
                            </label>

                            <input
                                type="number"
                                name="deal_value"
                                placeholder="Enter deal value"
                                value={formData.deal_value}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    {/* NOTES */}

                    <div className="lead-field full-width">

                        <label>
                            Notes
                        </label>

                        <textarea
                            name="notes"
                            placeholder="Add lead notes..."
                            value={formData.notes}
                            onChange={handleChange}
                            rows="5"
                        />

                    </div>

                    {/* ACTIONS */}

                    <div className="lead-actions">

                        <button

                            type="button"

                            className="cancel-lead-btn"

                            onClick={() =>
                                navigate("/leads")
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="create-lead-submit-btn"
                        >

                            {
                                loading

                                ? "Creating..."

                                : "Create Lead"
                            }

                        </button>
                        toast.success(
                            "Lead created successfully"
                        );

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateLeadPage;
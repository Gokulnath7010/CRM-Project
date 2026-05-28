import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/EditLeadPage.css";

function EditLeadPage() {

    const navigate =
        useNavigate();

    const { id } =
        useParams();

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

    useEffect(() => {

        fetchLead();

    }, []);

    const fetchLead = async () => {

        try {

            const response =
                await api.get(
                    `leads/${id}/`
                );

            setFormData(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit =
        async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await api.patch(

                `leads/${id}/`,

                formData
            );

            navigate("/leads");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    const handleDelete =
        async () => {

        const confirmed =
            window.confirm(
                "Delete this lead?"
            );

        if (!confirmed) return;

        try {

            await api.delete(
                `leads/${id}/`
            );

            navigate("/leads");

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="edit-lead-page">

            <div className="edit-lead-container">

                <div className="edit-lead-header">

                    <h1>
                        Edit Lead
                    </h1>

                    <p>
                        Update lead information,
                        stage and status
                    </p>

                </div>

                <form

                    onSubmit={handleSubmit}

                    className="edit-lead-form"
                >

                    <div className="edit-lead-grid">

                        <div className="edit-lead-field">

                            <label>
                                Name
                            </label>

                            <input

                                type="text"

                                name="name"

                                value={formData.name}

                                onChange={handleChange}
                            />

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Email
                            </label>

                            <input

                                type="email"

                                name="email"

                                value={formData.email}

                                onChange={handleChange}
                            />

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Phone
                            </label>

                            <input

                                type="text"

                                name="phone"

                                value={formData.phone}

                                onChange={handleChange}
                            />

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Company
                            </label>

                            <input

                                type="text"

                                name="company"

                                value={formData.company}

                                onChange={handleChange}
                            />

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Source
                            </label>

                            <input

                                type="text"

                                name="source"

                                value={formData.source}

                                onChange={handleChange}
                            />

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Deal Value
                            </label>

                            <input

                                type="number"

                                name="deal_value"

                                value={formData.deal_value}

                                onChange={handleChange}
                            />

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Stage
                            </label>

                            <select

                                name="stage"

                                value={formData.stage}

                                onChange={handleChange}
                            >

                                <option value="NEW">
                                    New
                                </option>

                                <option value="QUALIFIED">
                                    Qualified
                                </option>

                                <option value="PROPOSAL">
                                    Proposal
                                </option>

                                <option value="NEGOTIATION">
                                    Negotiation
                                </option>

                                <option value="WON">
                                    Won
                                </option>

                                <option value="LOST">
                                    Lost
                                </option>

                            </select>

                        </div>

                        <div className="edit-lead-field">

                            <label>
                                Status
                            </label>

                            <select

                                name="status"

                                value={formData.status}

                                onChange={handleChange}
                            >

                                <option value="NEW">
                                    New
                                </option>

                                <option value="CONTACTED">
                                    Contacted
                                </option>

                                <option value="QUALIFIED">
                                    Qualified
                                </option>

                                <option value="WON">
                                    Won
                                </option>

                                <option value="LOST">
                                    Lost
                                </option>

                            </select>

                        </div>

                    </div>

                    <div className="edit-lead-notes">

                        <label>
                            Notes
                        </label>

                        <textarea

                            rows="6"

                            name="notes"

                            value={formData.notes}

                            onChange={handleChange}
                        />

                    </div>

                    <div className="edit-lead-actions">

                        <button

                            type="button"

                            className="delete-lead-btn"

                            onClick={handleDelete}
                        >

                            Delete

                        </button>

                        <button

                            type="submit"

                            className="update-lead-btn"
                        >

                            {
                                loading

                                ? "Updating..."

                                : "Update Lead"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditLeadPage;
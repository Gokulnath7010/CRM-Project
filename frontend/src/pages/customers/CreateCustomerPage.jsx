import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateCustomerPage.css";

function CreateCustomerPage() {

    const navigate =
        useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({

            customer_name: "",

            email: "",

            phone: "",

            industry: "",

            status: "NEW",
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

            const token =
                localStorage.getItem(
                    "access"
                );

            await api.post(
                "customers/",
                formData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            navigate("/customers");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="create-customer-page">

            <div className="create-customer-container">

                {/* HEADER */}

                <div className="create-customer-header">

                    <h1>
                        Create Customer
                    </h1>

                    <p>
                        Add and manage
                        enterprise customers
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="create-customer-form"
                >

                    <div className="customer-grid">

                        <div className="customer-field">

                            <label>
                                Customer Name
                            </label>

                            <input
                                type="text"
                                name="customer_name"
                                placeholder="Enter customer name"
                                value={
                                    formData.customer_name
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="customer-field">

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

                        <div className="customer-field">

                            <label>
                                Phone
                            </label>

                            <input
                                type="text"
                                name="phone"
                                placeholder="Enter phone"
                                value={
                                    formData.phone
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="customer-field">

                            <label>
                                Industry
                            </label>

                            <input
                                type="text"
                                name="industry"
                                placeholder="Enter industry"
                                value={
                                    formData.industry
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="customer-field">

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

                    {/* ACTIONS */}

                    <div className="customer-actions">

                        <button

                            type="button"

                            className="cancel-customer-btn"

                            onClick={() =>
                                navigate(
                                    "/customers"
                                )
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="create-customer-submit-btn"
                        >

                            {
                                loading

                                ? "Creating..."

                                : "Create Customer"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateCustomerPage;
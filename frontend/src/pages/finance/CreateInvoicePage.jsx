import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateInvoicePage.css";

function CreateInvoicePage() {

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            customer_name: "",

            invoice_number: "",

            amount: "",

            gst_percentage: 18,

            status: "PENDING",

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

            await api.post(
                "finance/",
                formData
            );

            navigate("/finance");

        } catch (error) {

            console.log(error);
        }
    };

    const total =

        Number(formData.amount || 0)

        +

        (
            Number(formData.amount || 0)
            *
            Number(formData.gst_percentage || 0)
        ) / 100;

    return (

        <div className="create-invoice-page">

            <div className="create-invoice-container">

                {/* HEADER */}

                <div className="create-invoice-header">

                    <h1>
                        Create Invoice
                    </h1>

                    <p>
                        Generate professional
                        invoices for customers
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="create-invoice-form"
                >

                    <div className="invoice-grid">

                        <div className="invoice-field">

                            <label>
                                Customer Name
                            </label>

                            <input
                                type="text"
                                name="customer_name"
                                value={
                                    formData.customer_name
                                }
                                onChange={handleChange}
                                placeholder="Enter customer name"
                                required
                            />

                        </div>

                        <div className="invoice-field">

                            <label>
                                Invoice Number
                            </label>

                            <input
                                type="text"
                                name="invoice_number"
                                value={
                                    formData.invoice_number
                                }
                                onChange={handleChange}
                                placeholder="INV-1001"
                                required
                            />

                        </div>

                        <div className="invoice-field">

                            <label>
                                Amount
                            </label>

                            <input
                                type="number"
                                name="amount"
                                value={
                                    formData.amount
                                }
                                onChange={handleChange}
                                placeholder="Enter amount"
                                required
                            />

                        </div>

                        <div className="invoice-field">

                            <label>
                                GST Percentage
                            </label>

                            <input
                                type="number"
                                name="gst_percentage"
                                value={
                                    formData.gst_percentage
                                }
                                onChange={handleChange}
                            />

                        </div>

                        <div className="invoice-field">

                            <label>
                                Invoice Status
                            </label>

                            <select
                                name="status"
                                value={
                                    formData.status
                                }
                                onChange={handleChange}
                            >

                                <option value="PENDING">
                                    PENDING
                                </option>

                                <option value="PAID">
                                    PAID
                                </option>

                                <option value="OVERDUE">
                                    OVERDUE
                                </option>

                            </select>

                        </div>

                        <div className="invoice-field">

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

                    {/* TOTAL */}

                    <div className="invoice-total-card">

                        <h2>
                            Invoice Summary
                        </h2>

                        <div className="summary-row">

                            <span>
                                Base Amount
                            </span>

                            <span>
                                ₹
                                {
                                    Number(
                                        formData.amount || 0
                                    ).toLocaleString()
                                }
                            </span>

                        </div>

                        <div className="summary-row">

                            <span>
                                GST
                            </span>

                            <span>
                                {
                                    formData.gst_percentage
                                }%
                            </span>

                        </div>

                        <div className="summary-total">

                            <span>
                                Total
                            </span>

                            <span>
                                ₹
                                {
                                    total.toLocaleString()
                                }
                            </span>

                        </div>

                    </div>

                    {/* BUTTONS */}

                    <div className="invoice-actions">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() =>
                                navigate("/finance")
                            }
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            className="create-btn"
                        >

                            Create Invoice

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateInvoicePage;
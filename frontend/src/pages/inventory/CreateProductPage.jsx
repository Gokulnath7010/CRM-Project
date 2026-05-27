import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateProductPage.css";

function CreateProductPage() {

    const navigate =
        useNavigate();

    const [formData, setFormData] =
        useState({

            product_name: "",

            sku: "",

            category: "SOFTWARE",

            quantity: "",

            price: "",

            reorder_level: 10,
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

        try {

            setLoading(true);

            await api.post(
                "inventory/",
                formData
            );

            navigate("/inventory");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    // CALCULATED STOCK VALUE

    const stockValue =

        Number(formData.quantity || 0)

        *

        Number(formData.price || 0);

    return (

        <div className="create-product-page">

            <div className="create-product-container">

                {/* HEADER */}

                <div className="create-product-header">

                    <h1>
                        Add Product
                    </h1>

                    <p>
                        Create and manage
                        inventory products
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="create-product-form"
                >

                    <div className="product-grid">

                        {/* PRODUCT NAME */}

                        <div className="product-field">

                            <label>
                                Product Name
                            </label>

                            <input

                                type="text"

                                name="product_name"

                                placeholder="Enter product name"

                                value={
                                    formData.product_name
                                }

                                onChange={handleChange}

                                required
                            />

                        </div>

                        {/* SKU */}

                        <div className="product-field">

                            <label>
                                SKU
                            </label>

                            <input

                                type="text"

                                name="sku"

                                placeholder="SKU-1001"

                                value={
                                    formData.sku
                                }

                                onChange={handleChange}

                                required
                            />

                        </div>

                        {/* CATEGORY */}

                        <div className="product-field">

                            <label>
                                Category
                            </label>

                            <select

                                name="category"

                                value={
                                    formData.category
                                }

                                onChange={handleChange}
                            >

                                <option value="ELECTRONICS">
                                    Electronics
                                </option>

                                <option value="SOFTWARE">
                                    Software
                                </option>

                                <option value="HARDWARE">
                                    Hardware
                                </option>

                                <option value="SERVICES">
                                    Services
                                </option>

                            </select>

                        </div>

                        {/* QUANTITY */}

                        <div className="product-field">

                            <label>
                                Quantity
                            </label>

                            <input

                                type="number"

                                name="quantity"

                                placeholder="Enter quantity"

                                value={
                                    formData.quantity
                                }

                                onChange={handleChange}

                                required
                            />

                        </div>

                        {/* PRICE */}

                        <div className="product-field">

                            <label>
                                Price
                            </label>

                            <input

                                type="number"

                                name="price"

                                placeholder="Enter price"

                                value={
                                    formData.price
                                }

                                onChange={handleChange}

                                required
                            />

                        </div>

                        {/* REORDER */}

                        <div className="product-field">

                            <label>
                                Reorder Level
                            </label>

                            <input

                                type="number"

                                name="reorder_level"

                                value={
                                    formData.reorder_level
                                }

                                onChange={handleChange}

                                required
                            />

                        </div>

                    </div>

                    {/* SUMMARY */}

                    <div className="product-summary-card">

                        <h2>
                            Inventory Summary
                        </h2>

                        <div className="summary-row">

                            <span>
                                Quantity
                            </span>

                            <span>
                                {
                                    formData.quantity || 0
                                }
                            </span>

                        </div>

                        <div className="summary-row">

                            <span>
                                Price
                            </span>

                            <span>
                                ₹
                                {
                                    Number(
                                        formData.price || 0
                                    ).toLocaleString()
                                }
                            </span>

                        </div>

                        <div className="summary-total">

                            <span>
                                Total Stock Value
                            </span>

                            <span>
                                ₹
                                {
                                    stockValue.toLocaleString()
                                }
                            </span>

                        </div>

                    </div>

                    {/* ACTIONS */}

                    <div className="product-actions">

                        <button

                            type="button"

                            className="cancel-product-btn"

                            onClick={() =>
                                navigate(
                                    "/inventory"
                                )
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="create-product-submit-btn"
                        >

                            {
                                loading

                                ? "Creating..."

                                : "Create Product"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateProductPage;
import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/InventoryPage.css";

function InventoryPage() {

    const navigate =
        useNavigate();

    const [products, setProducts] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [categoryFilter, setCategoryFilter] =
        useState("ALL");

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const response =
                await api.get(
                    "inventory/"
                );

            setProducts(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    // FILTER

    const filteredProducts =

        products.filter((product) => {

            const searchText =
                search.toLowerCase();

            const matchesSearch =

                product.product_name
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                product.sku
                    ?.toLowerCase()
                    .includes(searchText);

            const matchesCategory =

                categoryFilter === "ALL"

                ||

                product.category ===
                categoryFilter;

            return (
                matchesSearch
                &&
                matchesCategory
            );
        });

    // STATS

    const totalProducts =
        products.length;

    const lowStockProducts =

        products.filter(
            (product) =>
                product.low_stock_alert
        ).length;

    const totalInventoryValue =

        products.reduce(
            (sum, product) =>

                sum +
                (
                    Number(product.price || 0)
                    *
                    Number(product.quantity || 0)
                ),

            0
        );

    const totalCategories =

        [
            ...new Set(
                products.map(
                    (p) => p.category
                )
            ),
        ].length;

    return (

        <div className="inventory-page">

            {/* TOPBAR */}

            <div className="inventory-topbar">

                <div className="inventory-title-section">

                    <h1>
                        Inventory Center
                    </h1>

                    <p>
                        Manage products,
                        stock levels, and
                        warehouse operations
                    </p>

                </div>

                <button

                    className="create-product-btn"

                    onClick={() =>
                        navigate(
                            "/inventory/create"
                        )
                    }
                >

                    + Add Product

                </button>

            </div>

            {/* KPI */}

            <div className="inventory-stats-grid">

                <div className="inventory-stat-card">

                    <div className="inventory-stat-icon">
                        📦
                    </div>

                    <h3>
                        Total Products
                    </h3>

                    <h2>
                        {totalProducts}
                    </h2>

                </div>

                <div className="inventory-stat-card">

                    <div className="inventory-stat-icon">
                        ⚠️
                    </div>

                    <h3>
                        Low Stock
                    </h3>

                    <h2>
                        {lowStockProducts}
                    </h2>

                </div>

                <div className="inventory-stat-card">

                    <div className="inventory-stat-icon">
                        💰
                    </div>

                    <h3>
                        Inventory Value
                    </h3>

                    <h2>
                        ₹
                        {totalInventoryValue.toLocaleString()}
                    </h2>

                </div>

                <div className="inventory-stat-card">

                    <div className="inventory-stat-icon">
                        🏷️
                    </div>

                    <h3>
                        Categories
                    </h3>

                    <h2>
                        {totalCategories}
                    </h2>

                </div>

            </div>

            {/* FILTER BAR */}

            <div className="inventory-filter-bar">

                <div className="inventory-search">

                    <input

                        type="text"

                        placeholder="Search products..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div className="inventory-filter-select">

                    <select

                        value={categoryFilter}

                        onChange={(e) =>
                            setCategoryFilter(
                                e.target.value
                            )
                        }
                    >

                        <option value="ALL">
                            All Categories
                        </option>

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

            </div>

            {/* GRID */}

            <div className="inventory-grid">

                {
                    filteredProducts.length > 0 ? (

                        filteredProducts.map(
                            (product) => (

                                <div

                                    key={product.id}

                                    className="inventory-card"
                                >

                                    {/* TOP */}

                                    <div className="inventory-card-top">

                                        <div className="inventory-avatar">
                                            📦
                                        </div>

                                        <div>

                                            <h2>

                                                {
                                                    product.product_name
                                                }

                                            </h2>

                                            <p>

                                                SKU:
                                                {" "}

                                                {
                                                    product.sku
                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {/* DETAILS */}

                                    <div className="inventory-details">

                                        <div>

                                            Category:
                                            {" "}

                                            {
                                                product.category
                                            }

                                        </div>

                                        <div>

                                            Quantity:
                                            {" "}

                                            {
                                                product.quantity
                                            }

                                        </div>

                                        <div>

                                            Price:
                                            {" "}

                                            ₹
                                            {
                                                product.price
                                            }

                                        </div>

                                        <div>

                                            Reorder Level:
                                            {" "}

                                            {
                                                product.reorder_level
                                            }

                                        </div>

                                    </div>

                                    {/* ALERT */}

                                    {
                                        product.low_stock_alert && (

                                            <div className="low-stock-alert">

                                                ⚠️ Low Stock Alert

                                            </div>
                                        )
                                    }

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-products">

                            No products found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default InventoryPage;
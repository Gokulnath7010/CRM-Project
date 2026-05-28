import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../api/axios";

import "../styles/GlobalSearch.css";

function GlobalSearch() {

    const navigate =
        useNavigate();

    const [query, setQuery] =
        useState("");

    const [results, setResults] =
        useState(null);

    const handleSearch =
        async (value) => {

        setQuery(value);

        if (!value.trim()) {

            setResults(null);

            return;
        }

        try {

            const response =
                await api.get(

                    `/search/?q=${value}`
                );

            setResults(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const handleNavigate = (

        type
    ) => {

        navigate(`/${type}`);

        setResults(null);

        setQuery("");
    };

    return (

        <div className="global-search">

            <input

                type="text"

                placeholder="Search leads, employees, projects..."

                value={query}

                onChange={(e) =>

                    handleSearch(
                        e.target.value
                    )
                }
            />

            {

                results && (

                    <div className="search-dropdown">

                        {

                            Object.entries(results).map(

                                ([key, items]) => (

                                    items.length > 0 && (

                                        <div
                                            key={key}
                                        >

                                            <h3>
                                                {key}
                                            </h3>

                                            {

                                                items.map(

                                                    (item) => (

                                                        <div

                                                            key={item.id}

                                                            className="search-item"

                                                            onClick={() =>

                                                                handleNavigate(
                                                                    key
                                                                )
                                                            }
                                                        >

                                                            {
                                                                item.name
                                                            }

                                                        </div>
                                                    )
                                                )
                                            }

                                        </div>
                                    )
                                )
                            )
                        }

                    </div>
                )
            }

        </div>
    );
}

export default GlobalSearch;
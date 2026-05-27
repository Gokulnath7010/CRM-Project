import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/CreateProjectPage.css";

function CreateProjectPage() {

    const navigate =
        useNavigate();

    const [users, setUsers] =
        useState([]);

    const [formData, setFormData] =
        useState({

            name: "",

            description: "",

            manager: "",

            team_members: [],

            status: "PLANNING",

            start_date: "",

            end_date: "",

        });

    useEffect(() => {

        fetchUsers();

    }, []);

    const fetchUsers = async () => {

        try {

            const response =
                await api.get(
                    "auth/users/"
                );

            setUsers(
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

    const handleTeamMembers =
        (e) => {

            const options =
                e.target.options;

            const values = [];

            for (
                let i = 0;
                i < options.length;
                i++
            ) {

                if (
                    options[i].selected
                ) {

                    values.push(
                        options[i].value
                    );
                }
            }

            setFormData({

                ...formData,

                team_members:
                    values,
            });
        };

    const handleSubmit =
        async (e) => {

            e.preventDefault();

            try {

                await api.post(

                    "projects/",

                    formData
                );

                navigate(
                    "/projects"
                );

            } catch (error) {

                console.log(
                    error.response.data
                );
            }
        };

    return (

        <div className="create-project-page">

            <div className="create-project-card">

                <h1>
                    Create Project
                </h1>

                <form
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Project Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="manager"
                        value={formData.manager}
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Manager
                        </option>

                        {
                            users.map((user) => (

                                <option
                                    key={user.id}
                                    value={user.id}
                                >

                                    {
                                        user.username
                                    }

                                </option>

                            ))
                        }

                    </select>

                    <label>
                        Team Members
                    </label>

                    <select
                        multiple
                        onChange={
                            handleTeamMembers
                        }
                    >

                        {
                            users.map((user) => (

                                <option
                                    key={user.id}
                                    value={user.id}
                                >

                                    {
                                        user.username
                                    }

                                </option>

                            ))
                        }

                    </select>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >

                        <option value="PLANNING">
                            Planning
                        </option>

                        <option value="IN_PROGRESS">
                            In Progress
                        </option>

                        <option value="COMPLETED">
                            Completed
                        </option>

                    </select>

                    <input
                        type="date"
                        name="start_date"
                        value={formData.start_date}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="date"
                        name="end_date"
                        value={formData.end_date}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">

                        Create Project

                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateProjectPage;
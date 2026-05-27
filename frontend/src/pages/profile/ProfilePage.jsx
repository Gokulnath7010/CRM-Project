import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/ProfilePage.css";

function ProfilePage() {

    const [profile, setProfile] =
        useState(null);

    const navigate =
        useNavigate();

    useEffect(() => {

        fetchProfile();

    }, []);

    const fetchProfile = async () => {

        try {

            const response =
                await api.get(
                    "auth/profile/"
                );

            console.log(
                response.data
            );

            setProfile(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    if (!profile) {

        return <div>Loading...</div>;
    }

    return (

            <div className="profile-content">


                <div className="profile-container">

                    <div className="profile-card">

                        <div className="profile-top">

                            {
                                profile.profile_picture ? (

                                    <img
                                        src={`http://127.0.0.1:8000${profile.profile_picture}`}
                                        alt="profile"
                                        className="profile-image"
                                    />

                                ) : (

                                    <div className="profile-placeholder">

                                        {
                                            profile.username?.charAt(0)
                                        }

                                    </div>

                                )
                            }

                            <h1>
                                {profile.username}
                            </h1>

                            <p className="role-badge">

                                {profile.role}

                            </p>

                        </div>

                        <div className="profile-info">

                            <div className="info-item">

                                <span>Email</span>

                                <strong>
                                    {profile.email}
                                </strong>

                            </div>

                            <div className="info-item">

                                <span>Phone</span>

                                <strong>
                                    {
                                        profile.phone ||
                                        "Not Added"
                                    }
                                </strong>

                            </div>

                            <div className="info-item">

                                <span>Department</span>

                                <strong>
                                    {
                                        profile.department ||
                                        "Not Added"
                                    }
                                </strong>

                            </div>

                        </div>

                        <button
                            className="edit-profile-btn"
                            onClick={() =>
                                navigate(
                                    "/edit-profile"
                                )
                            }
                        >

                            Edit Profile

                        </button>

                    </div>

                </div>

            </div>

    );
}

export default ProfilePage;
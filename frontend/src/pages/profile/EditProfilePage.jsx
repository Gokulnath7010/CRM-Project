import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/EditProfilePage.css";

function EditProfilePage() {

    const [profile, setProfile] =
        useState({});

    const [file, setFile] =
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

            setProfile(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const updateProfile = async () => {

        const formData =
            new FormData();

        formData.append(
            "phone",
            profile.phone || ""
        );

        formData.append(
            "department",
            profile.department || ""
        );

        if (file) {

            formData.append(
                "profile_picture",
                file
            );
        }

        try {

            await api.put(

                "auth/update-profile/",

                formData,

                {

                    headers: {

                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

            alert(
                "Profile Updated Successfully"
            );

            navigate("/profile");

        } catch (error) {

            console.log(error);
        }
    };

    return (

       

        

            <div className="profile-content">

                

                <div className="profile-container">

                    <div className="profile-card">

                        <h1>
                            Edit Profile
                        </h1>

                        {
                            profile.profile_picture && (

                                <img
                                    src={
                                        profile.profile_picture.startsWith("http")

                                        ? profile.profile_picture

                                        : `http://127.0.0.1:8000${profile.profile_picture}`
                                    }
                                    alt="profile"
                                    className="profile-image"
                                />

                            )
                        }

                        <input
                            type="file"
                            onChange={(e) =>
                                setFile(
                                    e.target.files[0]
                                )
                            }
                        />

                        <input
                            type="text"
                            placeholder="Phone"
                            value={
                                profile.phone || ""
                            }
                            onChange={(e) =>
                                setProfile({

                                    ...profile,

                                    phone:
                                        e.target.value,
                                })
                            }
                        />

                        <input
                            type="text"
                            placeholder="Department"
                            value={
                                profile.department || ""
                            }
                            onChange={(e) =>
                                setProfile({

                                    ...profile,

                                    department:
                                        e.target.value,
                                })
                            }
                        />

                        <button
                            onClick={
                                updateProfile
                            }
                        >

                            Save Changes

                        </button>

                    </div>

                </div>

            </div>

      
    );
}

export default EditProfilePage;
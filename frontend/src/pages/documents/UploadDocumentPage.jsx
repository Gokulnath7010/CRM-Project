import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/UploadDocumentPage.css";

function UploadDocumentPage() {

    const navigate =
        useNavigate();

    const [title, setTitle] =
        useState("");

    const [file, setFile] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [errorMessage, setErrorMessage] =
        useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setErrorMessage("");

        if (!file) {

            setErrorMessage(
                "Please select a file"
            );

            return;
        }

        try {

            setLoading(true);

            const formData =
                new FormData();

            formData.append(
                "title",
                title
            );

            formData.append(
                "file",
                file
            );

            console.log(
                "Uploading:",
                {
                    title,
                    file,
                }
            );

            const response =
                await api.post(

                    "/documents/",

                    formData,

                    {

                        headers: {

                            "Content-Type":
                                "multipart/form-data",
                        },
                    }
                );

            console.log(
                "UPLOAD SUCCESS:",
                response.data
            );

            navigate(
                "/documents"
            );

        } catch (error) {

            console.log(
                "UPLOAD ERROR:"
            );

            console.log(
                error.response
            );

            console.log(
                error.response?.data
            );

            if (
                error.response?.data
            ) {

                setErrorMessage(

                    JSON.stringify(
                        error.response.data
                    )
                );

            } else {

                setErrorMessage(
                    "Upload failed"
                );
            }

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="upload-document-page">

            <div className="upload-document-container">

                {/* HEADER */}

                <div className="upload-document-header">

                    <h1>
                        Upload Document
                    </h1>

                    <p>
                        Securely upload and
                        manage enterprise files
                    </p>

                </div>

                {/* ERROR */}

                {
                    errorMessage && (

                        <div
                            className="upload-error"
                        >

                            {
                                errorMessage
                            }

                        </div>
                    )
                }

                {/* FORM */}

                <form
                    onSubmit={
                        handleSubmit
                    }
                    className="upload-document-form"
                >

                    {/* TITLE */}

                    <div className="document-field">

                        <label>
                            Document Title
                        </label>

                        <input

                            type="text"

                            placeholder="Enter document title"

                            value={title}

                            onChange={(e) =>
                                setTitle(
                                    e.target.value
                                )
                            }

                            required
                        />

                    </div>

                    {/* FILE */}

                    <div className="document-field">

                        <label>
                            Select File
                        </label>

                        <input

                            type="file"

                            className="document-file-input"

                            onChange={(e) =>
                                setFile(
                                    e.target.files[0]
                                )
                            }

                            required
                        />

                    </div>

                    {/* ACTIONS */}

                    <div className="document-actions">

                        <button

                            type="button"

                            className="cancel-document-btn"

                            onClick={() =>
                                navigate(
                                    "/documents"
                                )
                            }
                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="upload-document-submit-btn"

                            disabled={
                                loading
                            }
                        >

                            {
                                loading

                                    ? "Uploading..."

                                    : "Upload Document"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default UploadDocumentPage;
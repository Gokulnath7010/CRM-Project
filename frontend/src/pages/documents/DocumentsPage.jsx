import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import api from "../../api/axios";

import "../../styles/DocumentsPage.css";

function DocumentsPage() {

    const navigate =
        useNavigate();

    const [documents, setDocuments] =
        useState([]);

    const [search, setSearch] =
        useState("");

    useEffect(() => {

        fetchDocuments();

    }, []);

    // FETCH DOCUMENTS

    const fetchDocuments = async () => {

        try {

            const response =
                await api.get(
                    "documents/"
                );

            console.log(
                "DOCUMENTS:",
                response.data
            );

            setDocuments(
                response.data
            );

        } catch (error) {

            console.log(
                "FETCH ERROR:"
            );

            console.log(error);
        }
    };

    // GET FILE URL

    const getFileUrl = (fileUrl) => {

        if (!fileUrl) {

            return "#";
        }

        // If backend already returns full URL

        if (
            fileUrl.startsWith(
                "http"
            )
        ) {

            return fileUrl;
        }

        // If backend returns /media/...

        return `http://127.0.0.1:8000${fileUrl}`;
    };

    // FILTER DOCUMENTS

    const filteredDocuments =

        documents.filter((doc) => {

            const text =
                search.toLowerCase();

            return (

                doc.title
                    ?.toLowerCase()
                    .includes(text)

                ||

                doc.uploaded_by_name
                    ?.toLowerCase()
                    .includes(text)
            );
        });

    // STATS

    const totalDocuments =
        documents.length;

    const pdfFiles =

        documents.filter((doc) =>

            doc.file
                ?.toLowerCase()
                .includes(".pdf")
        ).length;

    const imageFiles =

        documents.filter((doc) =>

            doc.file
                ?.toLowerCase()
                .includes(".png")

            ||

            doc.file
                ?.toLowerCase()
                .includes(".jpg")

            ||

            doc.file
                ?.toLowerCase()
                .includes(".jpeg")
        ).length;

    return (

        <div className="documents-page">

            {/* TOPBAR */}

            <div className="documents-topbar">

                <div className="documents-title-section">

                    <h1>
                        Document Center
                    </h1>

                    <p>
                        Manage enterprise
                        files and company
                        resources
                    </p>

                </div>

                <button

                    className="upload-document-btn"

                    onClick={() =>
                        navigate(
                            "/documents/upload"
                        )
                    }
                >

                    + Upload Document

                </button>

            </div>

            {/* STATS */}

            <div className="documents-stats-grid">

                <div className="documents-stat-card">

                    <div className="documents-stat-icon">
                        📁
                    </div>

                    <h3>
                        Total Documents
                    </h3>

                    <h2>
                        {totalDocuments}
                    </h2>

                </div>

                <div className="documents-stat-card">

                    <div className="documents-stat-icon">
                        📄
                    </div>

                    <h3>
                        PDF Files
                    </h3>

                    <h2>
                        {pdfFiles}
                    </h2>

                </div>

                <div className="documents-stat-card">

                    <div className="documents-stat-icon">
                        🖼️
                    </div>

                    <h3>
                        Images
                    </h3>

                    <h2>
                        {imageFiles}
                    </h2>

                </div>

                <div className="documents-stat-card">

                    <div className="documents-stat-icon">
                        ☁️
                    </div>

                    <h3>
                        Cloud Storage
                    </h3>

                    <h2>
                        Active
                    </h2>

                </div>

            </div>

            {/* SEARCH */}

            <div className="documents-filter-bar">

                <div className="documents-search">

                    <input

                        type="text"

                        placeholder="Search documents..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>

            </div>

            {/* DOCUMENT GRID */}

            <div className="documents-grid">

                {
                    filteredDocuments.length > 0 ? (

                        filteredDocuments.map(
                            (doc) => (

                                <div

                                    key={doc.id}

                                    className="document-card"
                                >

                                    {/* ICON */}

                                    <div className="document-icon">

                                        {
                                            doc.file
                                                ?.toLowerCase()
                                                .includes(".pdf")

                                                ? "📄"

                                                : "📁"
                                        }

                                    </div>

                                    {/* INFO */}

                                    <div className="document-info">

                                        <h3>
                                            {doc.title}
                                        </h3>

                                        <p>

                                            Uploaded by:
                                            {" "}

                                            {
                                                doc.uploaded_by_name
                                            }

                                        </p>

                                    </div>

                                    {/* ACTION */}

                                    <a

                                        href={
                                            getFileUrl(
                                                doc.file
                                            )
                                        }

                                        target="_blank"

                                        rel="noopener noreferrer"

                                        className="view-document-btn"
                                    >

                                        View File

                                    </a>

                                </div>
                            )
                        )

                    ) : (

                        <div className="no-documents">

                            No documents found.

                        </div>

                    )
                }

            </div>

        </div>
    );
}

export default DocumentsPage;
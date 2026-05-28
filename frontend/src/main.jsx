import React from "react";

import ReactDOM from "react-dom/client";

import { Toaster } from "react-hot-toast";

import {
    BrowserRouter,
} from "react-router-dom";

import App from "./App";

import "./index.css";

ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <React.StrictMode>

        <BrowserRouter>
            <Toaster

                position="top-right"

                toastOptions={{

                    duration: 3000,

                    style: {

                        borderRadius: "16px",

                        padding: "14px 18px",

                        fontSize: "14px",

                        fontWeight: "600",
                    },
                }}
            />

            <App />

        </BrowserRouter>

    </React.StrictMode>
);
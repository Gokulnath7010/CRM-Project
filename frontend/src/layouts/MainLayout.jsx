import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Layout.css";

function MainLayout() {

    return (

        <div className="app-layout">

            <Sidebar />

            <div className="app-main">

                <Navbar />

                <div className="app-content">

                    <Outlet />

                </div>

            </div>

        </div>
    );
}

export default MainLayout;
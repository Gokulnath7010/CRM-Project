import {
    useState,
} from "react";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Layout.css";

function MainLayout() {

    const [collapsed, setCollapsed] =
        useState(false);

    return (

        <div className="app-layout">

            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
            />

            <div
                className={
                    collapsed
                        ? "app-main collapsed"
                        : "app-main"
                }
            >

                <Navbar />

                <div className="app-content">

                    <Outlet />

                </div>

            </div>

        </div>
    );
}

export default MainLayout;
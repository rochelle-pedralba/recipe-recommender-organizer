import meal from "/assets/meal.png";
import logout from "/assets/logout.png"
import React, { useContext, useState } from "react";
import { API_BASE_URL } from "../config/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

export default function PrivateHeader() {

    const { user } = useContext(AuthContext);
    const navigate = useNavigate()

    const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
        try {
        await fetch(`${API_BASE_URL}/logout`, {
            method: "POST",
            credentials: "include", // IMPORTANT: so cookies are sent
        });

        // Redirect to login page after logout
        navigate("/login")
        } catch (error) {
        console.error("Logout failed:", error);
        }
    }
    };

    return (
        <header className="private-header">
            <div>
                <img className="logo" src={meal} />
                <h1>Lifer</h1>
            </div>

            <h1>{user?.username}</h1>
            <button onClick={handleLogout}><img className="logout" src={logout} /></button>
        </header>
    )
}
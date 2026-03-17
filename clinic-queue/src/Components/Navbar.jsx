import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Navbar() {
    const { logout } = useAuth();
    const navigate = useNavigate()
    return (
        <div style={navStyle}>
            
            <div style={{ fontWeight: "bold", fontSize: "20px" }}>
                Clinic CMS
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "15px" }} onClick={()=>{navigate('/userlist')}}>
                <span>Users</span>
                <button onClick={()=>{navigate('/addusers')}} style={btnStyle1}>
                    Add User
                </button>
                <button onClick={logout} style={btnStyle}>
                    Logout
                </button>
            </div>
        </div>
    );
}

const navStyle = {
    width: "100%",
    height: "60px",
    background: "#2c3e50",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
};

const btnStyle = {
    padding: "6px 12px",
    background: "#e74c3c",
    border: "none",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer"
};

const btnStyle1 = {
    padding: "6px 12px",
    background: "#837ce0",
    border: "none",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer"
};

export default Navbar;
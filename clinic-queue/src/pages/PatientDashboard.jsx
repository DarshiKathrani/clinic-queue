import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function PatientDashboard() {
    const navigate = useNavigate();
    const {logout} = useAuth()

    return (
        <div style={{ padding: "20px" }}>
            <h1>Patient Dashboard</h1>

            <div style={{
                display: "flex",
                gap: "20px",
                marginTop: "30px"
            }}>

                {/* View Appointments */}
                <button style={btnStyle} onClick={() => navigate('/appointments')}>
                     View Appointments
                </button>

                {/* Book Appointment */}
                <button style={btnStyle} onClick={() => navigate('/book-appointment')}>
                     Book Appointment
                </button>
                <button style={btnStyle} onClick={logout}>
                     Logout
                </button>
            </div>
        </div>
    );
}

const btnStyle = {
    padding: "15px 25px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#3498db",
    color: "white"
};

export default PatientDashboard;
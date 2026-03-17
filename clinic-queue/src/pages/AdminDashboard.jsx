import React, { useEffect, useState } from 'react';
import { AdminService } from '../services/AdminServices';
import Navbar from '../Components/Navbar';

function AdminDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDetails();
    }, []);

    const fetchDetails = async () => {
        try {
            const response = await AdminService.getAll();
            setData(response);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <h2>Loading...</h2>;

    return (
        <div>
            
            <Navbar />

           
            <div style={{ padding: "20px" }}>
                <h1>Admin Dashboard</h1>

                <h3>Clinic: {data?.clinicName}</h3>

                <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
                    <div style={cardStyle}>
                        <h2>{data?.userCount || 0}</h2>
                        <p>Users</p>
                    </div>

                    <div style={cardStyle}>
                        <h2>{data?.appointmentCount || 0}</h2>
                        <p>Appointments</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const cardStyle = {
    flex: 1,
    padding: "20px",
    borderRadius: "10px",
    background: "#f5f5f5",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

export default AdminDashboard;
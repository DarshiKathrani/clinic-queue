import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PatientService } from '../../services/PatientServices';

function AppointmentDetails() {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchDetails();
    }, []);

    const fetchDetails = async () => {
        try {
            const response = await PatientService.getById(id); 
            console.log(response);
            setData(response);
        } catch (err) {
            console.error(err);
        }
    };

    if (!data) return <h3>Loading...</h3>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>Appointment Details</h2>

            <p><b>Date:</b> {new Date(data.appointmentDate).toLocaleDateString()}</p>
            <p><b>Time:</b> {data.timeSlot}</p>
            <p><b>Status:</b> {data.status}</p>
            <p><b>Token:</b> {data.queueEntry?.tokenNumber}</p>

            {/* Prescription */}
            <h3>Prescription</h3>
            {data.prescription ? (
                <div>
                    <p>{data.prescription}</p>
                </div>
            ) : (
                <p>Not Added</p>
            )}

            {/* Report */}
            <h3>Report</h3>
            {data.report ? (
                <div>
                    <p>{data.report}</p>
                </div>
            ) : (
                <p>Not Added</p>
            )}
        </div>
    );
}

export default AppointmentDetails;
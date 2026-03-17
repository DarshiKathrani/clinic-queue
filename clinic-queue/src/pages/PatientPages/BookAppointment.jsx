import React, { useState } from 'react';
import { PatientService } from '../../services/PatientServices';

function BookAppointment() {
    const [form, setForm] = useState({
        appointmentDate: '',
        timeSlot: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const res = await PatientService.createAppointment(form);
            console.log(res);
            setMessage("Appointment Booked Successfully");
            setForm({
                appointmentDate: '',
                timeSlot: ''
            });

        } catch (err) {
            console.error(err);
            setMessage("Failed to book appointment");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Book Appointment</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Date:</label><br />
                    <input
                        type="date"
                        name="appointmentDate"
                        value={form.appointmentDate}
                        onChange={handleChange}
                        required
                    />
                </div><br />

                {/* Time Slot */}
                <div>
                    <label>Time Slot:</label><br />
                    <select
                        name="timeSlot"
                        value={form.timeSlot}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Time</option>
                        <option value="10:00-10:15">10:00 - 10:15</option>
                        <option value="10:15-10:30">10:15 - 10:30</option>
                        <option value="10:30-10:45">10:30 - 10:45</option>
                        <option value="10:45-11:00">10:45 - 11:00</option>
                    </select>
                </div><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Booking..." : "Book Appointment"}
                </button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default BookAppointment;
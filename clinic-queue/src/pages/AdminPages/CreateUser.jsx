import React, { useState } from 'react';
import { AdminService } from '../../services/AdminServices';

function CreateUser() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        role: '',
        phone: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await AdminService.createUsers(form);
            console.log(res);
            setMessage("User created successfully");

            setForm({
                name: '',
                email: '',
                password: '',
                role: '',
                phone: ''
            });

        } catch (err) {
            console.log("ERROR:", err.response?.data); 
            setMessage(err.response?.data?.message || "Error creating user");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Create User</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br /><br />

                <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br /><br />

                <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} /><br /><br />

                <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} /><br /><br />

                <select name="role" value={form.role} onChange={handleChange}>
                    <option value="">Select Role</option>
                    <option value="doctor">Doctor</option>
                    <option value="receptionist">Receptionist</option>
                    <option value="patient">Patient</option>
                </select><br /><br />

                <button type="submit">Create User</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default CreateUser;
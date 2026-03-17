import { useEffect, useState } from "react"
import { PatientService } from "../../services/PatientServices"
import { useNavigate } from "react-router-dom"
export default function AppointmentsList(){
    const navigate = useNavigate()
    const [appointments,setAppointments] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState("")
    
     useEffect(() => {
            fetchAppointments();
        }, []);
    const fetchAppointments = async()=>{
        try{
            const response = await PatientService.getAll()
            setAppointments(response);
        }
        catch(err){
            console.error("API ERROR:", err.response?.data || err.message);
        }
        finally{
            setLoading(false);
        }
    }
    return(
         <div>
            <h2>Appointments</h2>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Token</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map((appointment) => (
                        <tr key={appointment.id}>
                            <td>{appointment.appointmentDate}</td>
                            <td>{appointment.timeSlot}</td>
                            <td>{appointment.queueEntry.tokenNumber}</td>
                            <td>{appointment.status}</td>
                            <td>
                                <button onClick={()=>{navigate(`/appointments/${appointment.id}`)}}>Medicines & Report</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    )

}
    

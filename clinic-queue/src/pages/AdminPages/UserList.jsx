import { useEffect, useState } from "react"
import { AdminService } from "../../services/AdminServices"
export default function UserList(){
    const [users,setUsers] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState("")
    
     useEffect(() => {
            fetchUsers();
        }, []);
    const fetchUsers = async()=>{
        try{
            const response = await AdminService.getAllUsers()
            setUsers(response);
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
            <h2>Users</h2>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td>{user?.phone || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    )

}
    

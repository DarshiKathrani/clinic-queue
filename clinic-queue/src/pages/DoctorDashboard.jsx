import React from 'react'
import { useAuth } from '../context/AuthContext'

function DoctorDashboard() {
    const {logout} = useAuth();
  return (
    <div>
      This is Doctor Dashboard
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default DoctorDashboard

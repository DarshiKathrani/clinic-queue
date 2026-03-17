import React from 'react'
import { useAuth } from '../context/AuthContext'

function ReciptionistDashboard() {
    const {logout} = useAuth();
  return (
    <div>
      This is Reciptionist Dashboard
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default ReciptionistDashboard

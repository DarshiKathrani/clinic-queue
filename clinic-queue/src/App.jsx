import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import ProtectedRoute from './Components/ProtectedRoute'
import UserList from './pages/AdminPages/UserList'
import CreateUser from './pages/AdminPages/CreateUser'
import NotAuthorized from './Components/NotAuthorized'
import PatientDashboard from './pages/PatientDashboard'
import BookAppointment from './pages/PatientPages/BookAppointment'
import AppointmentsList from './pages/PatientPages/AppointmentsList'
import AppointmentDetails from './pages/PatientPages/AppointmentDetails'
import ReciptionistDashboard from './pages/ReciptionistDashboard'
import DoctorDashboard from './pages/DoctorDashboard'


function App() {
  const [count, setCount] = useState(0)

  return (
   <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route
          path="/dashboard"
          element={
            <ProtectedRoute  allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/not-authorized'
          element={<NotAuthorized/>}
        />
        <Route 
          path="/userlist"
          element={
             <ProtectedRoute  allowedRoles={['admin']}>
              <UserList/>
            </ProtectedRoute>
          }   
        />
        <Route
          path='/addusers'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
                <CreateUser/>
            </ProtectedRoute>
          }
        />

        <Route
          path='/patient-dashboard'
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientDashboard/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/book-appointment'
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <BookAppointment/>
            </ProtectedRoute>
          }
        />

        <Route
          path='/appointments'
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <AppointmentsList/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/appointments/:id'
          element = {
            <ProtectedRoute>
              <AppointmentDetails/>
            </ProtectedRoute>
          }
        />

        <Route
          path='/reciptionist-dashboard'
          element = {
            <ProtectedRoute allowedRoles={['receptionist']}>
              <ReciptionistDashboard/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/doctor-dashboard'
          element = {
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorDashboard/>
            </ProtectedRoute>
          }
        />
   </Routes>
  )
}

export default App

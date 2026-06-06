import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./frontend/Login.jsx"
import Register from "./frontend/Register.jsx"
import UserDashboard from "./frontend/UserDashboard.jsx"
import AdminDashboard from "./frontend/AdminDashboard.jsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Always separate pages */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboards */}
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
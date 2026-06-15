import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useState } from "react"
import Welcome from "./pages/Welcome"
import Register from "./pages/Register"
import Login from "./pages/Login"
import AccountSettings from "./pages/AccountSettings"

export default function App() {
  const [user, setUser] = useState(null)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register onSuccess={(u) => setUser(u)} />} />
        <Route path="/login" element={<Login onSuccess={(u) => setUser(u)} />} />
        <Route
          path="/settings"
          element={user ? <AccountSettings user={user} onLogout={() => setUser(null)} /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  )
}
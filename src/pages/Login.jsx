import { useState } from "react"
import { useNavigate } from "react-router-dom"
import InputField from "../components/InputField"

export default function Login({ onSuccess }) {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleLogin() {
    setError("")

    if (!email || !password) {
      setError("Please fill all fields.")
      return
    }

    const saved = localStorage.getItem("popx_user")
    if (!saved) {
      setError("No account found. Please register first.")
      return
    }

    const user = JSON.parse(saved)
    if (user.email === email && user.password === password) {
      onSuccess(user)
      navigate("/settings")
    } else {
      setError("Invalid email or password.")
    }
  }

  const isActive = email && password

  return (
    <div style={{ minHeight: "100vh", background: "#e5e5e5", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "white", width: "360px", padding: "30px" }}>

        <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "8px", lineHeight: "1.3" }}>
          Signin to your<br />PopX account
        </h1>
        <p style={{ color: "#999", fontSize: "13px", marginBottom: "28px", lineHeight: "1.6" }}>
          Sign in to review your profile details, continue your work, and stay connected.
        </p>

        <InputField label="Email Address" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email address" type="email" />
        <InputField label="Password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" type="password" />

        {error && <p style={{ color: "red", fontSize: "12px", marginBottom: "10px" }}>{error}</p>}

        <button
          onClick={handleLogin}
          style={{ width: "100%", padding: "14px", color: "white", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", background: isActive ? "#7B5EA7" : "#bbb", cursor: isActive ? "pointer" : "not-allowed" }}
        >
          Login
        </button>

      </div>
    </div>
  )
}
import { useNavigate } from "react-router-dom"

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: "100vh", background: "#e5e5e5", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "white", width: "360px", minHeight: "580px", padding: "30px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>

        <h1 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>Welcome to PopX</h1>
        <p style={{ color: "#999", fontSize: "13px", marginBottom: "28px", lineHeight: "1.6" }}>
          Create your account, explore PopX features, and get started in a few simple steps.
        </p>

        <button
          onClick={() => navigate("/register")}
          style={{ width: "100%", padding: "14px", background: "#7B5EA7", color: "white", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", marginBottom: "12px" }}
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          style={{ width: "100%", padding: "14px", background: "#ddd5f0", color: "#333", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}
        >
          Already Registered? Login
        </button>

      </div>
    </div>
  )
}
import { useNavigate } from "react-router-dom"

export default function AccountSettings({ user, onLogout }) {
  const navigate = useNavigate()

  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "VP"

  function handleLogout() {
    onLogout()
    navigate("/")
  }

  return (
    <div style={{ minHeight: "100vh", background: "#e5e5e5", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "white", width: "360px", minHeight: "500px", padding: "28px" }}>

        <h2 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "20px" }}>Account Settings</h2>
        <hr style={{ border: "none", borderTop: "1px solid #eee", marginBottom: "20px" }} />

        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#c8b4e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: "700", color: "#7B5EA7" }}>
              {initials}
            </div>
            <span style={{ position: "absolute", bottom: 0, right: 0, width: "16px", height: "16px", background: "#7B5EA7", borderRadius: "50%", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8px", color: "white" }}>
              ✎
            </span>
          </div>
          <div>
            <p style={{ fontWeight: "700", fontSize: "15px", margin: 0 }}>{user?.name}</p>
            <p style={{ color: "#888", fontSize: "13px", margin: "2px 0 0" }}>{user?.email}</p>
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #eee", marginBottom: "20px" }} />

        <p style={{ color: "#777", fontSize: "13px", lineHeight: "1.8" }}>
          Hello {user?.name?.split(" ")[0]}, welcome to your PopX account.
          Use this page to review and update your profile information, company
          details, and notification preferences. Keeping your information up to
          date helps your team collaborate more effectively.
        </p>

        <button
          onClick={handleLogout}
          style={{ marginTop: "32px", width: "100%", padding: "13px", background: "#fef0f0", color: "#e53e3e", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}
        >
          Logout
        </button>

      </div>
    </div>
  )
}
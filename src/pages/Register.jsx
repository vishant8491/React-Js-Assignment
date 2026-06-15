import { useState } from "react"
import { useNavigate } from "react-router-dom"
import InputField from "../components/InputField"

export default function Register({ onSuccess }) {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [company, setCompany] = useState("")
  const [isAgency, setIsAgency] = useState("yes")
  const [errors, setErrors] = useState({})

  function handleSubmit() {
    const err = {}
    if (!name) err.name = "Name is required"
    if (!phone) err.phone = "Phone is required"
    if (!email) err.email = "Email is required"
    if (!password) err.password = "Password is required"

    if (Object.keys(err).length > 0) {
      setErrors(err)
      return
    }

    const user = { name, phone, email, password, company, isAgency }
    localStorage.setItem("popx_user", JSON.stringify(user))
    onSuccess(user)
    navigate("/settings")
  }

  return (
    <div style={{ minHeight: "100vh", background: "#e5e5e5", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "white", width: "360px", padding: "30px" }}>

        <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "22px", lineHeight: "1.3" }}>
          Create your<br />PopX account
        </h1>

        <InputField label="Full Name*" value={name} onChange={e => setName(e.target.value)} placeholder="Enter Full Name" error={errors.name} />
        <InputField label="Phone number*" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter Phone Number" error={errors.phone} />
        <InputField label="Email address*" value={email} onChange={e => setEmail(e.target.value)} placeholder="vishant62@example.com" type="email" error={errors.email} />
        <InputField label="Password*" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" type="password" error={errors.password} />
        <InputField label="Company name" value={company} onChange={e => setCompany(e.target.value)} placeholder="Optional" />

        <p style={{ fontSize: "14px", color: "#333", marginBottom: "10px" }}>Are you an Agency?*</p>
        <div style={{ display: "flex", gap: "20px", marginBottom: "24px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
            <input type="radio" name="agency" value="yes" checked={isAgency === "yes"} onChange={() => setIsAgency("yes")} style={{ accentColor: "#7B5EA7" }} />
            Yes
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
            <input type="radio" name="agency" value="no" checked={isAgency === "no"} onChange={() => setIsAgency("no")} style={{ accentColor: "#7B5EA7" }} />
            No
          </label>
        </div>

        <button
          onClick={handleSubmit}
          style={{ width: "100%", padding: "14px", background: "#7B5EA7", color: "white", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}
        >
          Create Account
        </button>

      </div>
    </div>
  )
}
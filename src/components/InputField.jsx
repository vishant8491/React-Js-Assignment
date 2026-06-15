export default function InputField({ label, value, onChange, placeholder, type = "text", error }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ fontSize: "12px", color: "#7B5EA7", fontWeight: "600", display: "block", marginBottom: "4px" }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px",
          border: `1px solid ${error ? "red" : "#ddd"}`,
          borderRadius: "8px",
          fontSize: "14px",
          outline: "none",
          boxSizing: "border-box",
          background: "#fafafa"
        }}
      />
      {error && <p style={{ color: "red", fontSize: "11px", margin: "4px 0 0" }}>{error}</p>}
    </div>
  )
}
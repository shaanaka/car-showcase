export default function Navbar() {
  return (
    <header
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "68px",
    zIndex: 100,
    background: "rgba(255, 255, 255, 0.92)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #e5e7eb",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontFamily: "sans-serif",
  }}
>
      {/* Brand / Logo */}
      <a
        href="#home"
        style={{
          fontSize: "1.2rem",
          fontWeight: 700,
          color: "#09090b",
          textDecoration: "none",
        }}
      >
        LearnWithMe
      </a>

      {/* Navigation Links */}
      <nav style={{ display: "flex", gap: "50px", alignItems: "center" }}>
        <a href="#home" style={linkStyle}>
          Home
        </a>
       
        <a href="#about" style={linkStyle}>
          About Us
        </a>
         <a href="#courses" style={linkStyle}>
          Syllabus
        </a>
        <a href="#pricing" style={linkStyle}>
          Pricing
        </a>
        <a
          href="#register"
          style={{
            ...linkStyle,
            background: "#09090b",
            color: "#ffffff",
            padding: "8px 18px",
            borderRadius: "8px",
          }}
        >
          Register
        </a>
      </nav>
    </header>
  );
}

const linkStyle = {
  color: "#111827",
  textDecoration: "none",
  fontSize: "0.95rem",
  fontWeight: 500,
};
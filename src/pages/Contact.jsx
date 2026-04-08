import React from 'react'

const Contact = () => {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0F172A, #1E293B)",
      padding: "40px",
      fontFamily: "Segoe UI",
      color: "#fff"
    }}>
      <h1 style={{
        textAlign: "center",
        color: "#38BDF8",
        fontSize: "40px",
        letterSpacing: "4px",
        marginBottom: "10px"
      }}>
        Contact Us
      </h1>

      <p style={{
        textAlign: "center",
        color: "#94A3B8",
        marginBottom: "40px",
        fontSize: "16px"
      }}>
        We would love to hear from you!
      </p>

      <div style={{
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#1E293B",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
        border: "1px solid #334155"
      }}>
        <form>
          <label style={{ display: "block", marginBottom: "5px", color: "#38BDF8", fontWeight: "600" }}>
            Name
          </label>
          <input type="text" placeholder="Your Name" style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #334155",
            backgroundColor: "#0F172A",
            color: "#fff"
          }}/>

          <label style={{ display: "block", marginBottom: "5px", color: "#38BDF8", fontWeight: "600" }}>
            Email
          </label>
          <input type="email" placeholder="Your Email" style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #334155",
            backgroundColor: "#0F172A",
            color: "#fff"
          }}/>

          <label style={{ display: "block", marginBottom: "5px", color: "#38BDF8", fontWeight: "600" }}>
            Message
          </label>
          <textarea placeholder="Your Message" style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #334155",
            backgroundColor: "#0F172A",
            color: "#fff",
            minHeight: "120px"
          }} />

          <button type="submit" style={{
            width: "100%",
            padding: "12px",
            background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
            color: "#0F172A",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 8px 16px rgba(56,189,248,0.3)"
          }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact

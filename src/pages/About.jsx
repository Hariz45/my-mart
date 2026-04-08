import React from 'react'

const About = () => {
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
        About Us
      </h1>

      <p style={{
        textAlign: "center",
        color: "#94A3B8",
        marginBottom: "40px",
        fontSize: "16px"
      }}>
        Learn more about R-MART and our mission.
      </p>

      <div style={{
        maxWidth: "800px",
        margin: "0 auto",
        backgroundColor: "#1E293B",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
        border: "1px solid #334155",
        lineHeight: "1.6"
      }}>
        <h2 style={{ color: "#38BDF8", marginBottom: "15px" }}>Our Mission</h2>
        <p style={{ color: "#94A3B8", marginBottom: "20px" }}>
          At R-MART, our mission is to provide the best products at the most affordable prices. 
          We strive to offer a seamless shopping experience with top-quality products curated for you.
        </p>

        <h2 style={{ color: "#38BDF8", marginBottom: "15px" }}>Who We Are</h2>
        <p style={{ color: "#94A3B8", marginBottom: "20px" }}>
          We are a dedicated team of e-commerce enthusiasts who believe in customer satisfaction. 
          Every product you see on our platform is carefully selected to ensure quality and reliability.
        </p>

        <h2 style={{ color: "#38BDF8", marginBottom: "15px" }}>Why Choose Us?</h2>
        <p style={{ color: "#94A3B8" }}>
          From trendy products to classic essentials, we cover everything you need. Our transparent pricing, fast delivery, 
          and responsive customer support make R-MART the preferred choice for shoppers.
        </p>
      </div>
    </div>
  )
}

export default About

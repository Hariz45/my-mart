import React from 'react'

const Services = () => {
  // Sample services array
  const services = [
    {
      title: "Fast Delivery",
      description: "Get your orders delivered quickly and safely to your doorstep.",
    },
    {
      title: "Quality Products",
      description: "We ensure all our products meet high-quality standards.",
    },
    {
      title: "24/7 Support",
      description: "Our support team is available round-the-clock to help you.",
    },
    {
      title: "Easy Returns",
      description: "Hassle-free returns for a smooth shopping experience.",
    },
  ]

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
        Our Services
      </h1>

      <p style={{
        textAlign: "center",
        color: "#94A3B8",
        marginBottom: "40px",
        fontSize: "16px"
      }}>
        Discover the services that make shopping with R-MART special.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "25px",
        justifyItems: "stretch"
      }}>
        {services.map((service, index) => (
          <div key={index} style={{
            backgroundColor: "#1E293B",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
            border: "1px solid #334155",
            textAlign: "center",
            color: "#fff",
          }}>
            <h3 style={{ color: "#38BDF8", marginBottom: "10px" }}>
              {service.title}
            </h3>
            <p style={{ color: "#94A3B8" }}>
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services

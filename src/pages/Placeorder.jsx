import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Placeorder = () => {
  const navi = useNavigate()

  useEffect(() => {
    const redirect = setTimeout(() => {
      navi('/home')
    }, 3000)

    return () => clearTimeout(redirect)
  }, [navi])

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0F172A, #1E293B)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      color: "#fff",
      fontFamily: "Segoe UI"
    }}>

      <div style={{
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        background: "#22C55E",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        animation: "pop 0.6s ease"
      }}>
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h1 style={{ marginTop: "20px", color: "#38BDF8" }}>
        Your Order Placed Successfully!
      </h1>

      <p style={{ color: "#94A3B8" }}>
        Redirecting to home...
      </p>

      
      <style>
        {`
          @keyframes pop {
            0% { transform: scale(0); }
            80% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}
      </style>

    </div>
  )
}

export default Placeorder

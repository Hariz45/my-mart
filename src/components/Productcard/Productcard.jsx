import React, { useContext } from 'react'
import { GlobalState } from '../../App'

const Productcard = ({ Product }) => {
  const { cart, SetCart } = useContext(GlobalState)

  const addToCart = () => {

    const exist = cart.find(item => item.id === Product.id)

    if (exist) {
      const updatedcart = cart.map(item =>
        item.id === Product.id ? { ...item, qty: item.qty + 1 } : item
      )
      SetCart(updatedcart)
    } else {

      SetCart([...cart, { ...Product, qty: 1 }])
    }
  }

  return (
    <div style={{
      backgroundColor: "#1E293B",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
      border: "1px solid #334155",
      fontFamily: "Segoe UI",
      color: "#fff",
    }}>
      <img
        src={Product.image}
        width="80"
        alt={Product.title}
        style={{
          borderRadius: "10px",
          marginBottom: "15px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
          height: "150px",
          objectFit: "contain"
        }}
      />
      <h3 style={{ color: "#38BDF8", marginBottom: "10px" }}>{Product.title}</h3>
      <p style={{ margin: "5px 0", color: "#94A3B8" }}>₹{Product.price}</p>
      <p>⭐ {Product.rating?.rate}</p>

      <button
        onClick={addToCart}
        style={{
          marginTop: "15px",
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
        }}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default Productcard
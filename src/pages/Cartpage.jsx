import React, { useContext, useState } from 'react'
import { GlobalState } from '../App'
import { useNavigate } from 'react-router-dom'

const Cartpage = () => {
  const { cart, SetCart } = useContext(GlobalState)
  const [address, SetAddress] = useState("")
  const [addresssaved, SetAddressSaved] = useState(false)
  const [payment, SetPayment] = useState("")
  const navi = useNavigate()

  const increaseQty = (id) => {
    const updated = cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
    SetCart(updated)
  }

  const decreaseQty = (id) => {
    const updated = cart
      .map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item)
      .filter(item => item.qty > 0)
    SetCart(updated)
  }

  return (
    <div style={{
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Segoe UI",
      background: "linear-gradient(135deg, #0F172A, #1E293B)",
      color: "#fff"
    }}>

      <h1 style={{
        textAlign: "center",
        color: "#38BDF8",
        marginBottom: "30px"
      }}>
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center", color: "#94A3B8" }}>
          Your cart is empty
        </p>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          {cart.map((item) => (
            <div key={item.id} style={{
              display: "flex",
              gap: "15px",
              backgroundColor: "#1E293B",
              padding: "15px",
              borderRadius: "15px",
              border: "1px solid #334155",
              boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
              alignItems: "center"
            }}>
              <img
                src={item.image}
                width="80"
                alt={item.title}
                style={{ borderRadius: "8px", objectFit: "contain" }}
              />

              <div style={{ flex: 1 }}>
                <h4 style={{ color: "#38BDF8", marginBottom: "5px" }}>
                  {item.title}
                </h4>

                <p style={{ color: "#FACC15", marginBottom: "10px" }}>
                  ₹{item.price}
                </p>

                <div style={{ display: "flex", gap: "10px", marginBottom: "5px" }}>
                  <button
                    onClick={() => increaseQty(item.id)}
                    style={{
                      padding: "5px 12px",
                      background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
                      color: "#0F172A",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: "600"
                    }}>
                    +
                  </button>

                  <button
                    onClick={() => decreaseQty(item.id)}
                    style={{
                      padding: "5px 12px",
                      background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
                      color: "#0F172A",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: "600"
                    }}>
                    -
                  </button>
                </div>

                <p style={{ color: "#94A3B8" }}>
                  Quantity: {item.qty}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Address Section */}
      <div style={{
        marginTop: "40px",
        backgroundColor: "#1E293B",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #334155"
      }}>
        <h2 style={{ color: "#38BDF8", marginBottom: "10px" }}>
          Delivery Address
        </h2>

        <textarea
          placeholder='Enter Your Address'
          value={address}
          onChange={(e) => SetAddress(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #334155",
            backgroundColor: "#0F172A",
            color: "#fff",
            marginBottom: "10px"
          }}
        />

        <button
          onClick={() => SetAddressSaved(true)}
          disabled={!address}
          style={{
            padding: "8px 15px",
            background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
            color: "#0F172A",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600"
          }}>
          Submit
        </button>
      </div>

      {/* Payment Section */}
      {addresssaved && (
        <div style={{
          marginTop: "30px",
          backgroundColor: "#1E293B",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid #334155"
        }}>
          <h2 style={{ color: "#38BDF8", marginBottom: "15px" }}>
            Payment Method
          </h2>

          {["Card", "Upi", "NetBanking", "CashOnDelivery"].map((method) => (
            <label key={method} style={{ display: "block", marginBottom: "10px", cursor: "pointer" }}>
              <input
                type="radio"
                name="payment"
                value={method}
                onChange={(e) => SetPayment(e.target.value)}
                style={{ marginRight: "8px" }}
              />
              {method}
            </label>
          ))}
        </div>
      )}

      {/* Place Order Button */}
      {payment && (
        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <button
            onClick={() => navi('/placeorder')}
            style={{
              padding: "10px 20px",
              background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
              color: "#0F172A",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "16px"
            }}>
            Place Order
          </button>
        </div>
      )}

    </div>
  )
}

export default Cartpage

import React, { useContext, useRef } from 'react';
import { GlobalState } from '../App';
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const { User, SetUser } = useContext(GlobalState)
    const navi = useNavigate()

    const usernameRef = useRef("");
    const nameRef = useRef("");
    const mobileRef = useRef("");
    const mailRef = useRef("");
    const passwordRef = useRef("");
    const cpasswordRef = useRef("");

    const addData = (e) => {
        e.preventDefault()
        const data = {
            username: usernameRef.current.value,
            name: nameRef.current.value,
            mobile: mobileRef.current.value,
            mail: mailRef.current.value,
            password: passwordRef.current.value,
            cpassword: cpasswordRef.current.value
        }
        SetUser(data)
        navi('/')
    }

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            background: "linear-gradient(135deg, #0F172A, #1E293B)",
            fontFamily: "Segoe UI"
        }}>

            <form action="" onSubmit={addData} style={{
                backgroundColor: "#1E293B",
                padding: "45px",
                borderRadius: "18px",
                width: "380px",
                boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
                textAlign: "center",
                border: "1px solid #334155"
            }}>

                <h2 style={{
                    marginBottom: "25px",
                    color: "#38BDF8",
                    fontWeight: "600",
                    letterSpacing: "1px"
                }}>
                    Create Account
                </h2>

                <input type="text" placeholder='Enter Your Username' ref={usernameRef}
                    style={inputStyle} />

                <input type="text" placeholder='Enter Your Name' ref={nameRef}
                    style={inputStyle} />

                <input type="number" placeholder='Enter Your Mobile' ref={mobileRef}
                    style={inputStyle} />

                <input type="mail" placeholder='Enter Your Mail' ref={mailRef}
                    style={inputStyle} />

                <input type="password" placeholder='Enter Your Password' ref={passwordRef}
                    style={inputStyle} />

                <input type="password" placeholder='Enter Your Confirm Password' ref={cpasswordRef}
                    style={inputStyle} />

                <button style={{
                    width: "100%",
                    padding: "14px",
                    background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
                    color: "#0F172A",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    letterSpacing: "0.5px",
                    boxShadow: "0 10px 20px rgba(56,189,248,0.3)"
                }}>
                    Submit
                </button>

            </form>
        </div>
    )
}

const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #334155",
    backgroundColor: "#0F172A",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    boxShadow: "inset 0 0 8px rgba(0,0,0,0.4)"
}

export default Signup

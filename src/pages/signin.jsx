import React, { useContext, useRef } from 'react'
import { GlobalState } from '../App'
import { useNavigate } from 'react-router-dom'

const Signin = () => {
  const {User}=useContext(GlobalState)
  const navi=useNavigate()

  const usernameRef=useRef("");
  const passwordRef=useRef("");

  const checkLogin=(e)=>{
    e.preventDefault()

    const enteredusername=usernameRef.current.value;
    const enteredpassword=passwordRef.current.value;

    if(
      User.username === enteredusername &&
      User.password === enteredpassword
    ){
      alert("Login Successfully!")
       navi('/home')
    }else{
      alert("Invalid username or Password")
    }
    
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
      <form action="" onSubmit={checkLogin} style={{
        backgroundColor: "#1E293B",
        padding: "40px",
        borderRadius: "18px",
        width: "350px",
        boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        textAlign: "center",
        border: "1px solid #334155"
      }}>
        <h2 style={{
          marginBottom: "25px",
          color: "#38BDF8",
          letterSpacing: "1px"
        }}>
          Welcome Back
        </h2>

        <input 
          type="text" 
          placeholder='Enter Your Username' 
          ref={usernameRef}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "1px solid #334155",
            backgroundColor: "#0F172A",
            color: "#fff",
            fontSize: "14px",
            outline: "none",
            boxShadow: "inset 0 0 8px rgba(0,0,0,0.4)"
          }}
        />

        <input 
          type="Password" 
          placeholder='Enter Your Password' 
          ref={passwordRef}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "25px",
            borderRadius: "10px",
            border: "1px solid #334155",
            backgroundColor: "#0F172A",
            color: "#fff",
            fontSize: "14px",
            outline: "none",
            boxShadow: "inset 0 0 8px rgba(0,0,0,0.4)"
          }}
        />

        <button style={{
          width: "100%",
          padding: "14px",
          background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
          color: "#0F172A",
          border: "none",
          borderRadius: "10px",
          fontSize: "15px",
          fontWeight: "600",
          cursor: "pointer",
          boxShadow: "0 10px 20px rgba(56,189,248,0.3)"
        }}>
          Submit
        </button>

        <p 
          onClick={ ()=> navi('/signup')}
          style={{
            marginTop: "20px",
            color: "#94A3B8",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Create New Account
        </p>

      </form>
    </div>
  )
}

export default Signin;

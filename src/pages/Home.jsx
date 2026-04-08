import React, { useContext, useEffect } from 'react' 
import { GlobalState } from '../App'
import { useNavigate } from 'react-router-dom'
import {products} from '../Api/api'
import Productcard from '../components/Productcard/Productcard'

const Home = () => {
  const { Product, SetProduct } = useContext(GlobalState)
 
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then(res=> res.json())
    .then(data=> SetProduct(data))
    
  }, [])

  return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0F172A, #1E293B)",
        padding: "40px",
        fontFamily: "Segoe UI"
      }}>

        <h1 style={{
          textAlign: "center",
          color: "#38BDF8",
          fontSize: "40px",
          letterSpacing: "4px",
          marginBottom: "10px"
        }}>
          R - M A R T
        </h1>

        <p style={{
          textAlign: "center",
          color: "#94A3B8",
          marginBottom: "40px",
          fontSize: "16px"
        }}>
          Best Products At the Best Price
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap:"25px",
          justifyContent:"stretch"
        }}>
          {Product.map((item)=>{
            return <Productcard key={item.id} Product={item}/>
          })}
        </div>

      </div>
  )
}

export default Home

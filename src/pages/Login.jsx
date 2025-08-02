"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { TextField, Button, CircularProgress, Alert } from "@mui/material"
import { toast,Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./Auth.css"
import api from "../api/axios"
import AuthRoutes from "../services/auth";
import logo from "/assets/Logo/logo.webp"

const Login = ({ onLogin, isAuthenticated, dashboardNavigateHandler }) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [data,setData] = useState(null)
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard")
    }
  }, [isAuthenticated, navigate])


// console.log("Authenticate Log :", isAuthenticated)
// console.log("Authenticate Log :", localStorage.getItem("isAuthenticated"))
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  console.log(formData)
    try {
      const response = await AuthRoutes.loginApi(formData);
  
      setData(response);
     
      if (response.success == true) { 
        const token = response.token;

        localStorage.setItem("token", token)

        onLogin()
        dashboardNavigateHandler()

        toast.success(`${response.message}`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
          });
          setFormData({
            username: "",
            password: "",
        })
      }
     
    } catch(error){
        const errorMessage = error.response?.data?.message || "";
        toast.error(`${errorMessage || "Please try again later. something error occured."}`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
          });
    } finally {
      setLoading(false);
    }
  };
  console.log(data)
  

  return (
    <div className="auth-container d-flex justify-content-center align-items-center min-vh-100 p-3">
      <ToastContainer/>
      <div className="auth-card">
        <div className="auth-header text-center mb-4">
          <img src={logo} alt="bvc" className="auth-logo mb-3" />
          <h3 className="mb-2">Welcome Back</h3>
          {/* <p className="text-muted mb-0">Sign in to continue to Spike Admin</p> */}
        </div>
        {/* {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )} */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <TextField
            label="User Name"
            variant="outlined"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            required
            fullWidth
            className="auth-input mb-3"
          />
           <TextField
            label="Password"
            variant="outlined"
            name="password"
            type="password"
            value={formData.password}

            onChange={handleChange}
            required
            fullWidth
            className="auth-input mb-3"
          />
          {/* <TextField
            label="Password"
            variant="outlined"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
            className="auth-input mb-3"
          /> */}
          {/* <div className="auth-options d-flex justify-content-between align-items-center mb-3">
            <div className="remember-me d-flex align-items-center">
              <input type="checkbox" id="remember" className="me-2" />
              <label htmlFor="remember" className="mb-0">
                Remember me
              </label>
            </div>
            <Link to="#" className="forgot-password">
              Forgot password?
            </Link>
          </div> */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={loading}
            className="auth-button mt-3"
          >
            {loading ? <CircularProgress size={24} /> : "Sign In"}
          </Button>
        </form>
        <div className="auth-footer text-center mt-4">
          <p className="mb-0">
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login


"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { TextField, Button, CircularProgress, Alert } from "@mui/material"
import { toast,Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./Auth.css"
import AuthRoutes from "../services/auth";
import logo from "/assets/Logo/logo.webp"

const Register = ({isAuthenticated}) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    // name: "",
    // email: "",
    username:"",
    password: ""
    // confirmPassword: "",
  })
  const [passwordError, setPasswordError] = useState("")

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard")
    }
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })

    // if (e.target.name === "confirmPassword" || e.target.name === "password") {
    //   if (formData.password !== e.target.value && e.target.name === "confirmPassword") {
    //     setPasswordError("Passwords do not match")
    //   } else if (formData.confirmPassword !== e.target.value && e.target.name === "password") {
    //     setPasswordError("Passwords do not match")
    //   } else {
    //     setPasswordError("")
    //   }
    // }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await AuthRoutes.registerApi(formData);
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
        });
        
    } catch (error) {
      console.log(error.response?.error)
      const errorMessage = error.response?.data?.error|| "An error occurred. Please try again.";
      toast.error(`${errorMessage}`, {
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
  }

  return (
    <div className="auth-container d-flex justify-content-center align-items-center min-vh-100 p-3">
      <ToastContainer/>
      <div className="auth-card">
        <div className="auth-header text-center mb-4">
          <img src={logo} alt="bvc" className="auth-logo mb-3" />
          <h3 className="mb-2">Create Account</h3>
          {/* <p className="text-muted mb-0">Sign up to get started with Spike Admin</p> */}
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
          {/* <TextField
            label="Email"
            variant="outlined"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
            className="auth-input mb-3"
          /> */}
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
            error={!!passwordError && formData.confirmPassword !== ""}
            helperText={formData.confirmPassword !== "" ? passwordError : ""}
          />
          {/* <TextField
            label="Confirm Password"
            variant="outlined"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            fullWidth
            className="auth-input mb-3"
            error={!!passwordError}
            helperText={passwordError}
          /> */}
          {/* <div className="terms-checkbox d-flex align-items-start mb-3">
            <input type="checkbox" id="terms" required className="mt-1 me-2" />
            <label htmlFor="terms">
              I agree to the <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link>
            </label>
          </div> */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={loading || !!passwordError}
            className="auth-button mt-3"
          >
            {loading ? <CircularProgress size={24} /> : "Sign Up"}
          </Button>
        </form>
        <div className="auth-footer text-center mt-4">
          <p className="mb-0">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register


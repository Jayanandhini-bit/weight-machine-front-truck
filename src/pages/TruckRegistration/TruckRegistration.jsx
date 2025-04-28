"use client"

import { useState } from "react"
import { TextField, Button, InputAdornment,MenuItem, } from "@mui/material"
import { motion } from "framer-motion"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import LocalShippingIcon from "@mui/icons-material/LocalShipping"
import ScaleIcon from "@mui/icons-material/Scale"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import GroupWorkIcon from "@mui/icons-material/GroupWork";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"
import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./TruckRegistration.css"
import axios from "axios"

const TruckRegistration = ({ onLogout }) => {
  // Form state
  const [formData, setFormData] = useState({
    TruckNumber: "",
    TruckCapacity: "",
    TruckSelect: "",
  })

  // Validation state
  const [validation, setValidation] = useState({
    TruckNumber: {
      valid: false,
      error: "",
      touched: false,
    },
    TruckCapacity: {
      valid: false,
      error: "",
      touched: false,
    },
    TruckSelect: {
      valid: false,
      error: "",
      touched: false,
    },
  })

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })

    // Validate on change
    validateField(name, value)
  }

  // Validate individual field
  const validateField = (name, value) => {
    let isValid = false
    let error = ""

    if (name === "TruckNumber") {
      // Validate truck number format (e.g., TN-01-AB-1234)
      const truckNumberRegex = /^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/
      isValid = truckNumberRegex.test(value)
      error = isValid ? "" : "Format should be XX00XX0000 (e.g., TN01AB1234)"
    } else if (name === "TruckCapacity") {
      // Validate truck capacity (positive number)
      const capacity = Number.parseFloat(value)
      isValid = !isNaN(capacity) && capacity > 0
      error = isValid ? "" : "Capacity must be a positive number"
    }
    else if (name === "TruckSelect") {
      // Validate truck capacity (positive number)
      isValid = value.trim().length > 0 
      error = isValid ? "" : "Select Union/Hire"
    }

    setValidation({
      ...validation,
      [name]: {
        valid: isValid,
        error,
        touched: true,
      },
    })

    return isValid
  }

  // Check if form is valid
  const isFormValid = validation.TruckNumber.valid && validation.TruckCapacity.valid

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()


   try{

if (isFormValid) {
  const token = localStorage.getItem("token")
  console.log(token)
  const response = await axios.post("http://127.0.0.1:5002/add/truck_details", formData,{
    headers:{
      "Authorization": token,
      "Content-Type":"application/json"
    }
  })
  console.log(response)
  if(response.data?.success){
    toast.success("Truck details's registered successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })

    setFormData({
      TruckNumber: "",
      TruckCapacity: "",
      TruckSelect:""
    })

    setValidation({
      TruckNumber: {
        valid: false,
        error: "",
        touched: false,
      },
      TruckCapacity: {
        valid: false,
        error: "",
        touched: false,
      },
      TruckSelect: {
        valid: false,
        error: "",
        touched: false,
      },
    })
  
  }
} else {
  // Show error if form is invalid
  toast.error("Please fix the errors in the form", {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  })

  // Mark all fields as touched to show errors
  setValidation({
    TruckNumber: {
      ...validation.TruckNumber,
      touched: true,
    },
    TruckCapacity: {
      ...validation.TruckCapacity,
      touched: true,
    },
    TruckSelect: {
      ...validation.TruckSelect,
      touched: true,
    },
  })
}
   }
   catch (error){
    console.log(error.response)
    if(error.response?.status == 500){
    toast.error("Internal server error.", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }
  else if(error.response?.status == 400){
    toast.error("Truck number already exists.", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }
  else{
    toast.error("Please try again later.Something error occured.", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    })
  }
   }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  const buttonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        delay: 0.4,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 8px 15px rgba(67, 97, 238, 0.3)",
      transition: {
        type: "spring",
        stiffness: 400,
      },
    },
    tap: {
      scale: 0.95,
    },
    disabled: {
      scale: 1,
      opacity: 0.7,
    },
  }

  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10 col-12">
              <motion.div
                className="truck-registration-card"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <div className="truck-registration-header">
                  <motion.div className="truck-icon-wrapper" variants={itemVariants}>
                    <LocalShippingIcon className="truck-registration-icon" />
                  </motion.div>
                  <motion.h2 variants={itemVariants}>Truck Registration</motion.h2>
                  <motion.p variants={itemVariants}>Register a new truck to the fleet management system</motion.p>
                </div>

                <motion.form onSubmit={handleSubmit} className="truck-registration-form">
                <motion.div className="form-group" variants={itemVariants}>
                    <TextField
                      select
                      label="Union/Hire"
                      variant="outlined"
                      fullWidth
                      name="TruckSelect"
                      value={formData.TruckSelect}
                      onChange={handleChange}
                      error={validation.TruckSelect.touched && !validation.TruckSelect.valid}
                      helperText={
                        validation.TruckSelect.touched ? validation.TruckSelect.error : "Select Hire or Union"
                      }
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <GroupWorkIcon />
                          </InputAdornment>
                        ),
                        className: "union-hire-input",
                      }}
                      className="union-hire-field"
                    >
                      <MenuItem value="Hire">Hire</MenuItem>
                      <MenuItem value="Union">Union</MenuItem>
                    </TextField>
                  </motion.div>

                  <motion.div className="form-group" variants={itemVariants}>
                    <TextField
                      label="Truck Number"
                      variant="outlined"
                      fullWidth
                      name="TruckNumber"
                      value={formData.TruckNumber}
                      onChange={handleChange}
                      error={validation.TruckNumber.touched && !validation.TruckNumber.valid}
                      helperText={
                        validation.TruckNumber.touched ? validation.TruckNumber.error : "Format: XX-00-XX-0000"
                      }
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocalShippingIcon />
                          </InputAdornment>
                        ),
                        endAdornment: validation.TruckNumber.touched && (
                          <InputAdornment position="end">
                            {validation.TruckNumber.valid ? (
                              <CheckCircleOutlineIcon className="valid-icon" />
                            ) : (
                              <ErrorOutlineIcon className="error-icon" />
                            )}
                          </InputAdornment>
                        ),
                        className: "truck-input",
                      }}
                      className="truck-number-field"
                    />
                  </motion.div>
                  
                  <motion.div className="form-group" variants={itemVariants}>
                    <TextField
                      label="Truck Capacity (tons)"
                      variant="outlined"
                      fullWidth
                      type="number"
                      name="TruckCapacity"
                      value={formData.TruckCapacity}
                      onChange={handleChange}
                      error={validation.TruckCapacity.touched && !validation.TruckCapacity.valid}
                      helperText={
                        validation.TruckCapacity.touched
                          ? validation.TruckCapacity.error
                          : "Enter the maximum capacity in tons"
                      }
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <ScaleIcon />
                          </InputAdornment>
                        ),
                        endAdornment: validation.TruckCapacity.touched && (
                          <InputAdornment position="end">
                            {validation.TruckCapacity.valid ? (
                              <CheckCircleOutlineIcon className="valid-icon" />
                            ) : (
                              <ErrorOutlineIcon className="error-icon" />
                            )}
                          </InputAdornment>
                        ),
                        className: "truck-input",
                      }}
                      className="truck-capacity-field"
                    />
                  </motion.div>

                  <motion.div className="form-actions" variants={itemVariants} initial="hidden" animate="visible">
                    <motion.div
                      variants={buttonVariants}
                      whileHover={isFormValid ? "hover" : "disabled"}
                      whileTap={isFormValid ? "tap" : "disabled"}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={!isFormValid}
                        className="submit-button"
                        size="large"
                        startIcon={<LocalShippingIcon />}
                      >
                        Register Truck
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.form>

                <motion.div className="truck-registration-footer" variants={itemVariants}>
                  <p>
                    All trucks must be registered before they can be assigned to routes or drivers.
                    <br />
                    Make sure the truck number follows the correct format.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default TruckRegistration

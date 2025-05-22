"use client"

import { useState } from "react"
import { TextField, Button, InputAdornment } from "@mui/material"
import { motion } from "framer-motion"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter"
import CodeIcon from "@mui/icons-material/Code"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"
import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./BMCRegistration.css"
import bmcRoutes from "../../services/bmcApi"

const BMCRegistration = ({ onLogout }) => {
  // Form state
  const [formData, setFormData] = useState({
    BMCCode: "",
    BMCName: "",
  });
  // Validation state
  const [validation, setValidation] = useState({
    BMCCode: {
      valid: false,
      error: "",
      touched: false,
    },
    BMCName: {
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

    if (name === "BMCCode") {
      // Validate BMC code format (alphanumeric, min 3 chars)
      const bmcCodeRegex = /^[A-Za-z0-9]{3,}$/
      isValid = bmcCodeRegex.test(value)
      error = isValid ? "" : "BMC Code should be at least 3 alphanumeric characters"
    } else if (name === "BMCName") {
      // Validate BMC name (non-empty, min 3 chars)
      isValid = value.trim().length >= 3
      error = isValid ? "" : "BMC Name must be at least 3 characters long"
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
  const isFormValid = validation.BMCCode.valid && validation.BMCName.valid

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (isFormValid) {
         const response = await bmcRoutes.postBMCApi(formData)
        // Simulating API call success
        if (response?.success){
        toast.success("BMC registered successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }

        // Reset form after successful submission
        setFormData({
          BMCCode: "",
          BMCName: "",
        })

        setValidation({
          BMCCode: {
            valid: false,
            error: "",
            touched: false,
          },
          BMCName: {
            valid: false,
            error: "",
            touched: false,
          },
        })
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
          BMCCode: {
            ...validation.BMCCode,
            touched: true,
          },
          BMCName: {
            ...validation.BMCName,
            touched: true,
          },
        })
      }
    } catch (error) {
      console.log(error.response)
      if (error.response?.status == 500) {
        toast.error("Internal server error.", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
      } else if (error.response?.status == 400) {
        toast.error(`${error.response.data.message}`, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
      } else {
        toast.error("Please try again later. Something error occurred.", {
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
                className="bmc-registration-card"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <div className="bmc-registration-header">
                  <motion.div className="bmc-icon-wrapper" variants={itemVariants}>
                    <BusinessCenterIcon className="bmc-registration-icon" />
                  </motion.div>
                  <motion.h2 variants={itemVariants}>BMC Registration</motion.h2>
                  <motion.p variants={itemVariants}>Register a new BMC to the management system</motion.p>
                </div>

                <motion.form onSubmit={handleSubmit} className="bmc-registration-form">
                  <motion.div className="form-group" variants={itemVariants}>
                    <TextField
                      label="BMC Code"
                      variant="outlined"
                      fullWidth
                      name="BMCCode"
                      value={formData.BMCCode}
                      onChange={handleChange}
                      error={validation.BMCCode.touched && !validation.BMCCode.valid}
                      helperText={
                        validation.BMCCode.touched
                          ? validation.BMCCode.error
                          : "Enter a unique BMC code (min 3 characters)"
                      }
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <CodeIcon />
                          </InputAdornment>
                        ),
                        endAdornment: validation.BMCCode.touched && (
                          <InputAdornment position="end">
                            {validation.BMCCode.valid ? (
                              <CheckCircleOutlineIcon className="valid-icon" />
                            ) : (
                              <ErrorOutlineIcon className="error-icon" />
                            )}
                          </InputAdornment>
                        ),
                        className: "bmc-input",
                      }}
                      className="bmc-code-field"
                    />
                  </motion.div>

                  <motion.div className="form-group" variants={itemVariants}>
                    <TextField
                      label="BMC Name"
                      variant="outlined"
                      fullWidth
                      name="BMCName"
                      value={formData.BMCName}
                      onChange={handleChange}
                      error={validation.BMCName.touched && !validation.BMCName.valid}
                      helperText={
                        validation.BMCName.touched
                          ? validation.BMCName.error
                          : "Enter the full BMC name (min 3 characters)"
                      }
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <BusinessCenterIcon />
                          </InputAdornment>
                        ),
                        endAdornment: validation.BMCName.touched && (
                          <InputAdornment position="end">
                            {validation.BMCName.valid ? (
                              <CheckCircleOutlineIcon className="valid-icon" />
                            ) : (
                              <ErrorOutlineIcon className="error-icon" />
                            )}
                          </InputAdornment>
                        ),
                        className: "bmc-input",
                      }}
                      className="bmc-name-field"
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
                        startIcon={<BusinessCenterIcon />}
                      >
                        Register BMC
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.form>

                <motion.div className="bmc-registration-footer" variants={itemVariants}>
                  <p>
                    All BMCs must be registered before they can be assigned to operations.
                    <br />
                    Make sure the BMC code is unique and follows the correct format.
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

export default BMCRegistration

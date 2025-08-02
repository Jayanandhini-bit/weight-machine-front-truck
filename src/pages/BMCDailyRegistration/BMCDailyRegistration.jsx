"use client"

import { useState, useEffect } from "react"
import { TextField, Button, InputAdornment, Tooltip } from "@mui/material"
import { motion } from "framer-motion"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter"
import ScaleIcon from "@mui/icons-material/Scale"
import Inventory2Icon from "@mui/icons-material/Inventory2"
import ThermostatIcon from "@mui/icons-material/Thermostat"
import WaterDropIcon from "@mui/icons-material/WaterDrop"
import ScienceIcon from "@mui/icons-material/Science"
import SpeedIcon from "@mui/icons-material/Speed"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import LocalDrinkIcon from "@mui/icons-material/LocalDrink"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./BMCDailyRegistration.css"
import bmcdailyRoutes from "../../services/bmcdailyreport"

const BMCDailyRegistration = ({ onLogout }) => {
  // Form state
  const [formData, setFormData] = useState({
    bmcCode: "",
    weight: "",
    quantity: "",
    loadingTemperature: "",
    fat: "",
    snf: "",
    specificGravity: "",
    mbrt: "",
    litre: "",
  })

  // Validation state
  const [validation, setValidation] = useState({
    bmcCode: {
      valid: false,
      error: "",
      touched: false,
    },
    weight: {
      valid: false,
      error: "",
      touched: false,
    },
    quantity: {
      valid: false,
      error: "",
      touched: false,
    },
    loadingTemperature: {
      valid: false,
      error: "",
      touched: false,
    },
    fat: {
      valid: false,
      error: "",
      touched: false,
    },
    snf: {
      valid: false,
      error: "",
      touched: false,
    },
    specificGravity: {
      valid: false,
      error: "",
      touched: false,
    },
    mbrt: {
      valid: false,
      error: "",
      touched: false,
    },
  })

  // Calculate litre when weight or specific gravity changes
  useEffect(() => {
    if (formData.weight && formData.specificGravity) {
      const weight = Number.parseFloat(formData.weight)
      const specificGravity = Number.parseFloat(formData.specificGravity)

      if (!isNaN(weight) && !isNaN(specificGravity) && specificGravity !== 0) {
        const litre = (weight / specificGravity).toFixed(2)
        setFormData((prev) => ({
          ...prev,
          litre,
        }))
      }
    }
  }, [formData.weight, formData.specificGravity])

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target

    // Don't allow changes to litre field
    if (name === "litre") return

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

    switch (name) {
      case "bmcCode":
        isValid = value.trim().length >= 3
        error = isValid ? "" : "BMC Code must be at least 3 characters"
        break
      case "weight":
        const weightValue = Number.parseFloat(value)
        isValid = !isNaN(weightValue) && weightValue > 0
        error = isValid ? "" : "Weight must be a positive number"
        break
      case "quantity":
        const quantityValue = Number.parseFloat(value)
        isValid = !isNaN(quantityValue) && quantityValue > 0 && Number.isInteger(quantityValue)
        error = isValid ? "" : "Quantity must be a positive integer"
        break
      case "loadingTemperature":
        const tempValue = Number.parseFloat(value)
        isValid = !isNaN(tempValue)
        error = isValid ? "" : "Loading Temperature must be a number"
        break
      case "fat":
        const fatValue = Number.parseFloat(value)
        isValid = !isNaN(fatValue) && fatValue >= 0 && fatValue <= 100
        error = isValid ? "" : "Fat must be a number between 0 and 100"
        break
      case "snf":
        const snfValue = Number.parseFloat(value)
        isValid = !isNaN(snfValue) && snfValue >= 0 && snfValue <= 100
        error = isValid ? "" : "SNF must be a number between 0 and 100"
        break
      case "specificGravity":
        const sgValue = Number.parseFloat(value)
        isValid = !isNaN(sgValue) && sgValue > 0
        error = isValid ? "" : "Specific Gravity must be a positive number"
        break
      case "mbrt":
        const mbrtValue = Number.parseFloat(value)
        isValid = !isNaN(mbrtValue) && mbrtValue >= 0
        error = isValid ? "" : "MBRT must be a non-negative number"
        break
      default:
        break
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
  const isFormValid = () => {
    const requiredFields = [
      "bmcCode",
      "weight",
      "quantity",
      "loadingTemperature",
      "fat",
      "snf",
      "specificGravity",
      "mbrt",
    ]

    return requiredFields.every((field) => validation[field].valid)
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Mark all fields as touched to show validation errors
    const newValidation = { ...validation }
    Object.keys(newValidation).forEach((field) => {
      newValidation[field].touched = true
      validateField(field, formData[field])
    })
    setValidation(newValidation)

    if (!isFormValid()) {
      toast.error("Please fix the errors in the form", {
        position: "top-right",
        autoClose: 3000,
      })
      return
    }

    try {
      // In a real app, you would call your API here
      // const response = await bmcDailyRoutes.postBMCDailyApi(formData)
      if (isFormValid){
        const response = await bmcdailyRoutes.postBmcDailyApi(formData)

      
       if (response?.data?.success) {
      toast.success("Milk collection data saved successfully!", {
      position: "top-center",
      autoClose: 3000,
    })
  }
 
    }
      // Reset form after successful submission
      setFormData({
        bmcCode: "",
        weight: "",
        quantity: "",
        loadingTemperature: "",
        fat: "",
        snf: "",
        specificGravity: "",
        mbrt: "",
        litre: "",
      })

      // Reset validation
      const resetValidation = {}
      Object.keys(validation).forEach((field) => {
        resetValidation[field] = {
          valid: false,
          error: "",
          touched: false,
        }
      })
      setValidation(resetValidation)
    } catch (error) {
      console.error(error)
      toast.error("Failed to register BMC Daily data. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      })
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
            <div className="col-lg-10 col-md-12 col-12">
              <motion.div
                className="bmc-daily-registration-card"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <div className="bmc-daily-registration-header">
                  <motion.div className="bmc-daily-icon-wrapper" variants={itemVariants}>
                    <BusinessCenterIcon className="bmc-daily-registration-icon" />
                  </motion.div>
                  <motion.h2 variants={itemVariants}>BMC Daily Registration</motion.h2>
                  <motion.p variants={itemVariants}>Register daily BMC data with automatic litre calculation</motion.p>
                </div>

                <motion.form onSubmit={handleSubmit} className="bmc-daily-registration-form">
                  <div className="row">
                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="BMC Code"
                          variant="outlined"
                          fullWidth
                          name="bmcCode"
                          value={formData.bmcCode}
                          onChange={handleChange}
                          error={validation.bmcCode.touched && !validation.bmcCode.valid}
                          helperText={validation.bmcCode.touched ? validation.bmcCode.error : "Enter BMC code"}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <BusinessCenterIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.bmcCode.touched && (
                              <InputAdornment position="end">
                                {validation.bmcCode.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>

                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="Weight"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="weight"
                          value={formData.weight}
                          onChange={handleChange}
                          error={validation.weight.touched && !validation.weight.valid}
                          helperText={validation.weight.touched ? validation.weight.error : "Enter weight in kg"}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <ScaleIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.weight.touched && (
                              <InputAdornment position="end">
                                {validation.weight.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="Quantity"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleChange}
                          error={validation.quantity.touched && !validation.quantity.valid}
                          helperText={
                            validation.quantity.touched ? validation.quantity.error : "Enter quantity as whole number"
                          }
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Inventory2Icon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.quantity.touched && (
                              <InputAdornment position="end">
                                {validation.quantity.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>

                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="Loading Temperature"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="loadingTemperature"
                          value={formData.loadingTemperature}
                          onChange={handleChange}
                          error={validation.loadingTemperature.touched && !validation.loadingTemperature.valid}
                          helperText={
                            validation.loadingTemperature.touched
                              ? validation.loadingTemperature.error
                              : "Enter loading temperature in °C"
                          }
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <ThermostatIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.loadingTemperature.touched && (
                              <InputAdornment position="end">
                                {validation.loadingTemperature.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="Fat"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="fat"
                          value={formData.fat}
                          onChange={handleChange}
                          error={validation.fat.touched && !validation.fat.valid}
                          helperText={validation.fat.touched ? validation.fat.error : "Enter fat percentage (0-100)"}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <WaterDropIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.fat.touched && (
                              <InputAdornment position="end">
                                {validation.fat.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>

                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="SNF"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="snf"
                          value={formData.snf}
                          onChange={handleChange}
                          error={validation.snf.touched && !validation.snf.valid}
                          helperText={validation.snf.touched ? validation.snf.error : "Enter SNF percentage (0-100)"}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <ScienceIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.snf.touched && (
                              <InputAdornment position="end">
                                {validation.snf.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="Specific Gravity"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="specificGravity"
                          value={formData.specificGravity}
                          onChange={handleChange}
                          error={validation.specificGravity.touched && !validation.specificGravity.valid}
                          helperText={
                            validation.specificGravity.touched
                              ? validation.specificGravity.error
                              : "Enter specific gravity (e.g., 1.03)"
                          }
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <SpeedIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.specificGravity.touched && (
                              <InputAdornment position="end">
                                {validation.specificGravity.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>

                    <div className="col-md-6">
                      <motion.div className="form-group" variants={itemVariants}>
                        <TextField
                          label="MBRT"
                          variant="outlined"
                          fullWidth
                          type="number"
                          name="mbrt"
                          value={formData.mbrt}
                          onChange={handleChange}
                          error={validation.mbrt.touched && !validation.mbrt.valid}
                          helperText={validation.mbrt.touched ? validation.mbrt.error : "Enter MBRT value in hours"}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <AccessTimeIcon />
                              </InputAdornment>
                            ),
                            endAdornment: validation.mbrt.touched && (
                              <InputAdornment position="end">
                                {validation.mbrt.valid ? (
                                  <CheckCircleOutlineIcon className="valid-icon" />
                                ) : (
                                  <ErrorOutlineIcon className="error-icon" />
                                )}
                              </InputAdornment>
                            ),
                            className: "bmc-daily-input",
                          }}
                          className="bmc-daily-field"
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mx-auto">
                      <motion.div className="form-group" variants={itemVariants}>
                        <Tooltip title="Calculated as Weight / Specific Gravity" arrow placement="top">
                          <TextField
                            label="Litre"
                            variant="outlined"
                            fullWidth
                            name="litre"
                            value={formData.litre}
                            onChange={handleChange}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <LocalDrinkIcon />
                                </InputAdornment>
                              ),
                              endAdornment: (
                                <InputAdornment position="end">
                                  <InfoOutlinedIcon className="info-icon" />
                                </InputAdornment>
                              ),
                              readOnly: true,
                              className: "bmc-daily-input calculated-field",
                            }}
                            className="bmc-daily-field calculated-field"
                            helperText="Auto-calculated (Weight / Specific Gravity)"
                          />
                        </Tooltip>
                      </motion.div>
                    </div>
                  </div>

                  <motion.div className="form-actions" variants={itemVariants} initial="hidden" animate="visible">
                    <motion.div
                      variants={buttonVariants}
                      whileHover={isFormValid() ? "hover" : "disabled"}
                      whileTap={isFormValid() ? "tap" : "disabled"}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        className="submit-button"
                        size="large"
                        startIcon={<BusinessCenterIcon />}
                      >
                        Register BMC Daily Data
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.form>

                <motion.div className="bmc-daily-registration-footer" variants={itemVariants}>
                  <p>
                    All BMC daily data must be registered accurately.
                    <br />
                    The litre value is automatically calculated based on weight and specific gravity.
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

export default BMCDailyRegistration

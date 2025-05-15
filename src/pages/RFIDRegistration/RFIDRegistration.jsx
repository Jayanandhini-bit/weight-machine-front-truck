"use client"

import { useState,useRef } from "react"
import { useNavigate } from "react-router-dom"
import { motion, useAnimation, AnimatePresence } from "framer-motion"
import { TextField, Button, InputAdornment, CircularProgress, Paper, Typography } from "@mui/material"
import { toast,Bounce, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import NfcIcon from "@mui/icons-material/Nfc"
import TouchAppIcon from "@mui/icons-material/TouchApp"
import HowToRegIcon from "@mui/icons-material/HowToReg"
import PersonIcon from "@mui/icons-material/Person"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./RFIDRegistration.css"
import rfidImage from "/assets/RFID.png"
import RFIDRoutes from "../../services/rfidApi"

const RFIDRegistration = ({ onLogout }) => {
  const navigate = useNavigate()
  const controls = useAnimation()

  // State for RFID detection and form
  const [rfidDetected, setRfidDetected] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [formData, setFormData] = useState({
    RFID: "",
    ROLL_NO: "",
  })

  //Ref for RFID input ref
  const rfidInputRef  = useRef()


  // Validation state
  const [validation, setValidation] = useState({
    ROLL_NO: {
      valid: false,
      error: "",
      touched: false,
    },
  })

  // Animation variants
  const cardVariants = {
    initial: {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      scale: 1,
    },
    animate: {
      rotateY: [0, 10, 0, -10, 0],
      rotateX: [0, 5, 0, -5, 0],
      y: [0, -20, 0, -10, 0],
      scale: [1, 1.05, 1, 1.02, 1],
      transition: {
        duration: 6,
        ease: "easeInOut",
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "loop",
      },
    },
    exit: {
      y: -50,
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  }

  const glowVariants = {
    initial: { opacity: 0.5, scale: 1 },
    animate: {
      opacity: [0.5, 0.8, 0.5, 0.7, 0.5],
      scale: [1, 1.1, 1, 1.05, 1],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "loop",
      },
    },
  }

  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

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

  const simulateRFIDDetection = () => {
    setIsScanning(true)

    rfidInputRef.current?.focus()
  
    setTimeout(() => {
      const rfidValue = rfidInputRef.current?.value
  
      if (rfidValue?.length > 0) {
        setFormData((prev) => ({ ...prev, RFID: rfidValue }))
        setRfidDetected(true)
        toast.success("RFID card detected successfully!", {
          position: "top-right",
          autoClose: 3000,
        })
        setIsScanning(false)
      } else {
        toast.error("RFID not detected. Please try again.", {
          position: "top-right",
          autoClose: 3000,
        })
        setIsScanning(false)
      }
  
      setIsScanning(false)
    }, 3000)
  }
  
  

 const rfidScanInputValueChangeHandler = (e) => {

      setFormData({
        ...formData,
        RFID: e.target.value,
      })
  }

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

    if (name === "ROLL_NO") {
      isValid = value.trim().length >= 3
      error = isValid ? "" : "Driver Roll Number must be at least 3 characters"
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
  const isFormValid = validation.ROLL_NO.valid && formData.RFID

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isFormValid) {
    try{
      const response = await RFIDRoutes.postRFIDData(formData)
      if(response.success){
      toast.success("RFID data submitted successfully!", {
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

      // Navigate to success page with RFID and ROLL_NO
      navigate("/rfid-success", {
        state: {
          RFID: formData.RFID,
          ROLL_NO: formData.ROLL_NO,
        },
      });
    }
    }
    catch(error){
   const errorMessage = error.response.data.message;
<<<<<<< HEAD
   toast.error(`${errorMessage || "Something error occured please try again later"}`, {
=======
   toast.success(`${errorMessage || "Something error occured please try again later"}`, {
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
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
    }
     

    } else {
      // Show error if form is invalid
      toast.error("Please fix the errors in the form", {
        position: "top-right",
        autoClose: 3000,
      })

      // Mark all fields as touched to show errors
      setValidation({
        ROLL_NO: {
          ...validation.ROLL_NO,
          touched: true,
        },
      })
    }
  }

  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <motion.div
            className="rfid-registration-container"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="rfid-registration-header" variants={itemVariants}>
              <div className="d-flex align-items-center">
                <div className="rfid-icon-wrapper">
<<<<<<< HEAD
                  <NfcIcon className="rfid-icons" />
=======
                  <NfcIcon className="rfid-icon" />
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                </div>
                <div>
                  <h2 className="mb-0">RFID Registration</h2>
                  <p className="text-muted mb-0">Register a new RFID card to a driver</p>
                </div>
              </div>
            </motion.div>

            <div className="row justify-content-center">
              <div className="col-lg-8 col-md-10 col-12">
                <motion.div className="rfid-card-container" variants={itemVariants}>
                  <AnimatePresence mode="wait">
                    {!rfidDetected ? (
                      <motion.div
                        className="rfid-animation-container"
                        key="rfid-animation"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <motion.div className="glow-effect" variants={glowVariants} />
                        <motion.div className="rfid-card" variants={cardVariants}>
                          <img src={rfidImage || "/placeholder.svg"} alt="RFID Card" className="rfid-image" />
                        </motion.div>
                        <motion.div className="tap-instruction">
                          <Typography variant="h5" className="tap-text">
                            Tap to register your card
                          </Typography>
                          <motion.div
                            className="tap-icon-container"
                            animate={{
                              y: [0, -10, 0],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              repeatType: "loop",
                            }}
                          >
                            <TouchAppIcon className="tap-icon" />
                          </motion.div>
                          <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={simulateRFIDDetection}
                            disabled={isScanning}
                            className="scan-button"
                            startIcon={isScanning ? <CircularProgress size={20} color="inherit" /> : <NfcIcon />}
                          >
                            {isScanning ? "Scanning..." : "Scan RFID Card"}
                          </Button>
                          <TextField
                            inputRef={rfidInputRef} // this is important
                            label="RFID Number"
                            variant="outlined"
                            fullWidth
                            name="RFID"
                            value={formData.RFID}
                            onChange={rfidScanInputValueChangeHandler}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <NfcIcon />
                                </InputAdornment>
                              ),
                              className: "rfid-input",
                            }}
                            helperText="Auto-detected RFID number (hidden)"
                            style={{
                              position: 'absolute',
                              opacity: 0,
                              height: 0,
                              pointerEvents:"none"
                            }}
                          />

                        </motion.div>
                      </motion.div>
                    ) : (
                      <motion.div
                        className="rfid-form-container"
                        key="rfid-form"
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <Paper elevation={3} className="rfid-form-paper">
                          <form onSubmit={handleSubmit}>
                            <Typography variant="h6" className="form-title">
                              RFID Card Detected
                            </Typography>

                            <TextField
                              label="RFID Number"
                              variant="outlined"
                              fullWidth
                              name="RFID"
                              value={formData.RFID}
                              InputProps={{
                                // readOnly: true,
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <NfcIcon />
                                  </InputAdornment>
                                ),
                                className: "rfid-input",
                              }}
                              helperText="Auto-detected RFID number (read-only)"
                              className="mb-4"
                            />

                            <TextField
                              label="Driver Roll Number"
                              variant="outlined"
                              fullWidth
                              name="ROLL_NO"
                              value={formData.ROLL_NO}
                              onChange={handleChange}
                              error={validation.ROLL_NO.touched && !validation.ROLL_NO.valid}
                              helperText={
                                validation.ROLL_NO.touched
                                  ? validation.ROLL_NO.error
                                  : "Enter driver's roll number"
                              }
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <PersonIcon />
                                  </InputAdornment>
                                ),
                                className: "rfid-input",
                              }}
                              className="mb-4"
                            />

                            <div className="d-flex justify-content-between">
                              <Button
                                variant="outlined"
                                color="secondary"
                                onClick={() => {
                                  setRfidDetected(false)
                                  setFormData({
                                    RFID: "",
                                    ROLL_NO: "",
                                  })
                                }}
                                className="action-button"
                              >
                                Cancel
                              </Button>

                              <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                disabled={!isFormValid}
                                className="action-button"
                                startIcon={<HowToRegIcon />}
                              >
                                Register RFID
                              </Button>
                            </div>
                          </form>
                        </Paper>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>

            <motion.div className="rfid-registration-footer" variants={itemVariants}>
              <p>
                All RFID cards must be registered before they can be used in the system.
                <br />
                Make sure to associate each RFID card with the correct driver.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default RFIDRegistration

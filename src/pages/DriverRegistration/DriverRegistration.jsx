"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { TextField, Button, InputAdornment, IconButton, Avatar, Paper, Typography, Box, Tooltip } from "@mui/material"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import PersonIcon from "@mui/icons-material/Person"
import HomeIcon from "@mui/icons-material/Home"
import BadgeIcon from "@mui/icons-material/Badge"
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera"
import RefreshIcon from "@mui/icons-material/Refresh"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"
import SaveIcon from "@mui/icons-material/Save"
import ClearIcon from "@mui/icons-material/Clear"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./DriverRegistration.css"
import axios from "axios"

const DriverRegistration = ({ onLogout }) => {
  const fileInputRef = useRef(null)

  // Form state
  const [formData, setFormData] = useState({
    DriverName: "",
    DriverAge:"",
    DriverPhoneNumber:"",
    DriverAddress: "",
    DriverLicenseNumber:"",
    DriverRFID: "",
    DriverPhoto:"",
  })

  // Preview state
  const [photoPreview, setPhotoPreview] = useState("")

  // Validation state
  const [validation, setValidation] = useState({
    DriverName: {
      valid: false,
      error: "",
      touched: false,
    },
    DriverAge: {
      valid: false,
      error: "",
      touched: false,
    },
    DriverPhoneNumber: {
      valid: false,
      error: "",
      touched: false,
    },
    DriverAddress: {
      valid: false,
      error: "",
      touched: false,
    },
    DriverLicenseNumber: {
      valid: false,
      error: "",
      touched: false,
    },
  })

  // Generate RFID on component mount
  useEffect(() => {
    generateRFID()
  }, [])

  // Generate a random 8-digit RFID
  const generateRFID = () => {
    const rfid = Math.floor(10000000 + Math.random() * 90000000).toString()
    setFormData((prev) => ({
      ...prev,
      DriverRFID: rfid,
    }))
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

  // Handle photo upload
  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      const reader = new FileReader()
     const data =  reader.onloadend = () => {
        setPhotoPreview(reader.result)
        setFormData({
          ...formData,
          DriverPhoto:reader.result.split(",")[1],
        })
      }
      reader.readAsDataURL(file)
      console.log(photoPreview)
      // Check if file is an image
      if (!file.type.match("image.*")) {
        toast.error("Please select an image file", {
          position: "top-right",
          autoClose: 3000,
        })
        return
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB", {
          position: "top-right",
          autoClose: 3000,
        })
        return
      }

     

      // Create preview URL

    }

  }
  console.log(photoPreview)
  // Clear photo
  const clearPhoto = () => {
    setFormData({
      ...formData,
      DriverPhoto: "",
    })
    setPhotoPreview("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Validate individual field
  const validateField = (name, value) => {
    let isValid = false
    let error = ""

    if (name === "DriverName") {
      isValid = value.trim().length >= 3
      error = isValid ? "" : "Driver name must be at least 3 characters"
    }
    else if (name === "DriverAge") {
      isValid = (value.trim().length >= 2  && value.trim().length <=2) && (value.trim() >=18 )
      
      error = isValid ? "" : "Please enter vaild age"
    }
    else if (name === "DriverPhoneNumber") {
      isValid = value.trim().length >= 10 && value.trim().length <= 10
      error = isValid ? "" : "Please enter valid mobile number"
    }
    else if (name === "DriverAddress") {
      isValid = value.trim().length >= 5
      error = isValid ? "" : "Address must be at least 5 characters"
    }
    else if (name === "DriverLicenseNumber") {
      const licenseRegex = /^[A-Z]{2}\d{2}\s?\d{4,}$/;
      isValid = licenseRegex.test(value.trim())
      error = isValid ? "" : "Enter a valid license number (e.g., TN01 123456)"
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
  const isFormValid = validation.DriverName.valid && validation.DriverAddress.valid

  // Handle form submission
  const handleSubmit =async (e) => {
    e.preventDefault()
    try{
    if (isFormValid) {
    
        const token=localStorage.getItem("token")
        const response = await axios.post("http://127.0.0.1:5003/add/driver/details",formData,{
            headers:{"Content-Type":"application/json", "Authorization":token}
          })
        console.log(response.data.status)
          if(response.data?.success){
            toast.success("Driver detail's registered successfully!", {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            })
            // Reset form after successful submission
      setFormData({
        DriverName: "",
        DriverAge:"",
        DriverPhoneNumber: "",
        DriverAddress: "",
        DriverLicenseNumber: "",
        DriverRFID: "",
        DriverPhoto: "",
      })
      setPhotoPreview("")
      setValidation({
        DriverName: {
          valid: false,
          error: "",
          touched: false,
        },
        DriverAge:{
          valid: false,
          error:"",
          touched:false,
        },
        DriverPhoneNumber: {
          valid: false,
          error: "",
          touched: false,
        },
        DriverAddress: {
          valid: false,
          error: "",
          touched: false,
        },
        DriverLicenseNumber: {
          valid: false,
          error: "",
          touched: false,
        },
      })

      // Generate new RFID
      generateRFID()

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
          
          }

    } else {
      // Show error if form is invalid
      toast.error("Please fix the errors in the form", {
        position: "top-right",
        autoClose: 3000,
      })

      // Mark all fields as touched to show errors
      setValidation({
        DriverName: {
          ...validation.DriverName,
          touched: true,
        },
        DriverAge: {
          ...validation.DriverAge,
          touched: true,
        },
        DriverPhoneNumber: {
          ...validation.DriverPhoneNumber,
          touched: true,
        },
        DriverAddress: {
          ...validation.DriverAddress,
          touched: true,
        },
        DriverLicenseNumber: {
          ...validation.DriverLicenseNumber,
          touched: false,
        },
      })
    }
  }
  catch(error){
    console.log(error.response.data.message)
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
      toast.error(`${error.response.data.message}`, {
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

  const photoContainerVariants = {
    hover: {
      boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.15)",
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 300,
      },
    },
  }

  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-11 col-12">
              <motion.div
                className="driver-registration-container"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <motion.div className="driver-registration-header" variants={itemVariants}>
                  <div className="d-flex align-items-center">
                    <div className="driver-icon-wrapper">
                      <PersonIcon className="driver-registration-icon" />
                    </div>
                    <div>
                      <h2 className="mb-0">Driver Registration</h2>
                      <p className="text-muted mb-0">Register a new driver to the fleet management system</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div className="row" variants={containerVariants}>
                  <div className="col-lg-8 col-md-7 col-12">
                    <motion.div className="driver-form-container" variants={itemVariants}>
                      <form onSubmit={handleSubmit}>
                        <motion.div className="form-group" variants={itemVariants}>
                          <TextField
                            label="Driver Name"
                            variant="outlined"
                            fullWidth
                            name="DriverName"
                            value={formData.DriverName}
                            onChange={handleChange}
                            error={validation.DriverName.touched && !validation.DriverName.valid}
                            helperText={
                              validation.DriverName.touched ? validation.DriverName.error : "Enter driver's full name"
                            }
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <PersonIcon />
                                </InputAdornment>
                              ),
                              endAdornment: validation.DriverName.touched && (
                                <InputAdornment position="end">
                                  {validation.DriverName.valid ? (
                                    <CheckCircleOutlineIcon className="valid-icon" />
                                  ) : (
                                    <ErrorOutlineIcon className="error-icon" />
                                  )}
                                </InputAdornment>
                              ),
                              className: "driver-input",
                            }}
                            className="mb-4"
                          />
                        </motion.div>

                        <motion.div className="form-group" variants={itemVariants}>
                          <TextField
                            label="Driver Age"
                            variant="outlined"
                            fullWidth
                            name="DriverAge"
                            value={formData.DriverAge}
                            onChange={handleChange}
                            error={validation.DriverAge.touched && !validation.DriverAge.valid}
                            helperText={
                              validation.DriverAge.touched ? validation.DriverAge.error : "Enter driver's age"
                            }
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <PersonIcon />
                                </InputAdornment>
                              ),
                              endAdornment: validation.DriverAge.touched && (
                                <InputAdornment position="end">
                                  {validation.DriverAge.valid ? (
                                    <CheckCircleOutlineIcon className="valid-icon" />
                                  ) : (
                                    <ErrorOutlineIcon className="error-icon" />
                                  )}
                                </InputAdornment>
                              ),
                              className: "driver-input",
                            }}
                            className="mb-4"
                          />
                        </motion.div>
                         
                        <motion.div className="form-group" variants={itemVariants}>
                          <TextField
                            label="Driver Mobile Number"
                            variant="outlined"
                            fullWidth
                            name="DriverPhoneNumber"
                            value={formData.DriverPhoneNumber}
                            onChange={handleChange}
                            error={validation.DriverPhoneNumber.touched && !validation.DriverPhoneNumber.valid}
                            helperText={
                              validation.DriverPhoneNumber.touched ? validation.DriverPhoneNumber.error : "Enter proper mobile number"
                            }
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <PersonIcon />
                                </InputAdornment>
                              ),
                              endAdornment: validation.DriverPhoneNumber.touched && (
                                <InputAdornment position="end">
                                  {validation.DriverPhoneNumber.valid ? (
                                    <CheckCircleOutlineIcon className="valid-icon" />
                                  ) : (
                                    <ErrorOutlineIcon className="error-icon" />
                                  )}
                                </InputAdornment>
                              ),
                              className: "driver-input",
                            }}
                            className="mb-4"
                          />
                        </motion.div>

                        <motion.div className="form-group" variants={itemVariants}>
                          <TextField
                            label="Driver Address"
                            variant="outlined"
                            fullWidth
                            multiline
                            rows={3}
                            name="DriverAddress"
                            value={formData.DriverAddress}
                            onChange={handleChange}
                            error={validation.DriverAddress.touched && !validation.DriverAddress.valid}
                            helperText={
                              validation.DriverAddress.touched
                                ? validation.DriverAddress.error
                                : "Enter driver's complete address"
                            }
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start" style={{ alignSelf: "flex-start", marginTop: "16px" }}>
                                  <HomeIcon />
                                </InputAdornment>
                              ),
                              endAdornment: validation.DriverAddress.touched && (
                                <InputAdornment position="end" style={{ alignSelf: "flex-start", marginTop: "16px" }}>
                                  {validation.DriverAddress.valid ? (
                                    <CheckCircleOutlineIcon className="valid-icon" />
                                  ) : (
                                    <ErrorOutlineIcon className="error-icon" />
                                  )}
                                </InputAdornment>
                              ),
                              className: "driver-input",
                            }}
                            className="mb-4"
                          />
                        </motion.div>
                        <motion.div className="form-group" variants={itemVariants}>
                          <TextField
                            label="Driver LicenseNumber"
                            variant="outlined"
                            fullWidth
                            multiline
                            rows={3}
                            name="DriverLicenseNumber"
                            value={formData.DriverLicenseNumber}
                            onChange={handleChange}
                            error={validation.DriverLicenseNumber.touched && !validation.DriverLicenseNumber.valid}
                            helperText={
                              validation.DriverLicenseNumber.touched
                                ? validation.DriverLicenseNumber.error
                                : "Enter driver's proper licenseNumber"
                            }
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start" style={{ alignSelf: "flex-start", marginTop: "16px" }}>
                                  <HomeIcon />
                                </InputAdornment>
                              ),
                              endAdornment: validation.DriverLicenseNumber.touched && (
                                <InputAdornment position="end" style={{ alignSelf: "flex-start", marginTop: "16px" }}>
                                  {validation.DriverLicenseNumber.valid ? (
                                    <CheckCircleOutlineIcon className="valid-icon" />
                                  ) : (
                                    <ErrorOutlineIcon className="error-icon" />
                                  )}
                                </InputAdornment>
                              ),
                              className: "driver-input",
                            }}
                            className="mb-4"
                          />
                        </motion.div>

                        <motion.div className="form-group" variants={itemVariants}>
                          <TextField
                            label="Driver RFID"
                            variant="outlined"
                            fullWidth
                            name="DriverRFID"
                            value={formData.DriverRFID}
                            InputProps={{
                              readOnly: true,
                              startAdornment: (
                                <InputAdornment position="start">
                                  <BadgeIcon />
                                </InputAdornment>
                              ),
                              endAdornment: (
                                <InputAdornment position="end">
                                  <Tooltip title="Generate new RFID">
                                    <IconButton onClick={generateRFID} edge="end" size="small">
                                      <RefreshIcon />
                                    </IconButton>
                                  </Tooltip>
                                </InputAdornment>
                              ),
                              className: "driver-input",
                            }}
                            helperText="Auto-generated 8-digit RFID (click refresh to generate new)"
                            className="mb-4"
                          />
                        </motion.div>

                        <motion.div
                          className="form-actions d-flex justify-content-end"
                          variants={itemVariants}
                          initial="hidden"
                          animate="visible"
                        >
                          <motion.div
                            variants={buttonVariants}
                            whileHover={isFormValid ? "hover" : "disabled"}
                            whileTap={isFormValid ? "tap" : "disabled"}
                          >
                            <Button
                              type="submit"
                              variant="contained"
                              color="primary"
                              disabled={!isFormValid}
                              className="submit-button"
                              size="large"
                              startIcon={<SaveIcon />}
                            >
                              Register Driver
                            </Button>
                          </motion.div>
                        </motion.div>
                      </form>
                    </motion.div>
                  </div>

                  <div className="col-lg-4 col-md-5 col-12 mt-4 mt-md-0">
                    <motion.div
                      className="driver-photo-container"
                    //   variants={itemVariants}
                      whileHover="hover"
                      variants={photoContainerVariants}
                    >
                      <Paper elevation={3} className="photo-paper">
                        <Typography variant="h6" className="photo-title">
                          Driver Photo
                        </Typography>
                        <Box className="photo-upload-area">
                          {photoPreview ? (
                            <div className="photo-preview-container">
                              <Avatar src={photoPreview} alt="Driver" className="photo-preview" variant="rounded" />
                              <div className="photo-actions">
                                <Tooltip title="Change photo">
                                  <IconButton
                                    color="primary"
                                    onClick={() => fileInputRef.current.click()}
                                    className="photo-action-button"
                                  >
                                    <PhotoCameraIcon />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Remove photo">
                                  <IconButton color="error" onClick={clearPhoto} className="photo-action-button">
                                    <ClearIcon />
                                  </IconButton>
                                </Tooltip>
                              </div>
                            </div>
                          ) : (
                            <div className="photo-placeholder" onClick={() => fileInputRef.current.click()}>
                              <PhotoCameraIcon className="photo-icon" />
                              <Typography variant="body2" className="photo-text">
                                Click to upload driver photo
                              </Typography>
                              <Typography variant="caption" className="photo-subtext">
                                JPG, PNG or GIF (Max. 5MB)
                              </Typography>
                            </div>
                          )}
                          <input type="file" hidden ref={fileInputRef} onChange={handlePhotoChange} accept="image/*" />
                        </Box>
                      </Paper>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div className="driver-registration-footer" variants={itemVariants}>
                  <p>
                    All drivers must be registered before they can be assigned to trucks or routes.
                    <br />
                    Make sure all information is accurate and up-to-date.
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

export default DriverRegistration

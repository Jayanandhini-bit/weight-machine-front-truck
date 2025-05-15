"use client"

import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button, Avatar, Paper, Typography, Divider, CircularProgress } from "@mui/material"
import HomeIcon from "@mui/icons-material/Home"
import NfcIcon from "@mui/icons-material/Nfc"
import BadgeIcon from "@mui/icons-material/Badge"
import HomeWorkIcon from "@mui/icons-material/HomeWork"
import PhoneIcon from "@mui/icons-material/Phone"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./RFIDSuccess.css"
import RFIDRoutes from "../../services/rfidApi"

const RFIDSuccess = ({ onLogout }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [driver, setDriver] = useState(null)

<<<<<<< HEAD
  // Base 64 Prefix
  const base64Prefix = "data:image/png;base64,"

=======
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
  // Get RFID and Roll Number from location state
  const rfidNumber = location.state?.RFID
  const driverRollNumber = location.state?.ROLL_NO

  // Fetch driver data based on roll number
  useEffect(() => {
    // Simulate API call delay
<<<<<<< HEAD
    const timer = setTimeout(async () => {
      // In a real app, this would be an API call
      const fetchedDriver = await RFIDRoutes.getFilteredRFIDData(rfidNumber, driverRollNumber)
      console.log(fetchedDriver.data)
      setDriver(fetchedDriver.data)
=======
    const timer = setTimeout(() => {
      // In a real app, this would be an API call
      const fetchedDriver = RFIDRoutes.getFilteredRFIDData(rfidNumber, driverRollNumber)

      setDriver(fetchedDriver)
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [driverRollNumber])

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.3,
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

  const photoVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  }

  const successIconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: [0, 1.2, 1],
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const pulseAnimation = {
    scale: [1, 1.05, 1],
    boxShadow: ["0 0 0 0 rgba(67, 97, 238, 0.2)", "0 0 0 15px rgba(67, 97, 238, 0)", "0 0 0 0 rgba(67, 97, 238, 0)"],
    transition: {
      duration: 2,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "loop",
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
                className="rfid-success-container"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <motion.div className="success-header" variants={itemVariants}>
                  <motion.div className="success-icon-wrapper" variants={successIconVariants} animate={pulseAnimation}>
                    <CheckCircleIcon className="success-icon" />
                  </motion.div>
                  <Typography variant="h4" className="success-title">
                    RFID Registration Successful
                  </Typography>
                  <Typography variant="body1" className="success-subtitle">
                    The RFID card has been successfully registered to the driver
                  </Typography>
                </motion.div>

                <motion.div className="success-card-container" variants={itemVariants}>
                  <Paper elevation={3} className="success-card">
                    {loading ? (
                      <div className="loading-container">
                        <CircularProgress size={60} className="loading-spinner" />
                        <Typography variant="h6" className="mt-3">
                          Loading driver information...
                        </Typography>
                      </div>
                    ) : (
                      <div className="driver-details">
                        <motion.div className="driver-photo-container" variants={photoVariants}>
<<<<<<< HEAD
                          <Avatar src={`${base64Prefix}${driver?.DRIVER_PHOTO}`} alt={driver?.DRIVER_NAME} className="driver-photo" />
=======
                          <Avatar src={driver.photo} alt={driver.name} className="driver-photo" />
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                        </motion.div>

                        <motion.div className="driver-info" variants={itemVariants}>
                          <Typography variant="h5" className="driver-name">
<<<<<<< HEAD
                            {driver?.DRIVER_NAME}
=======
                            {driver.name}
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                          </Typography>

                          <Divider className="my-3" />

                          <motion.div
                            className="info-item"
                            variants={itemVariants}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <NfcIcon className="info-icon" />
                            <div>
                              <Typography variant="body2" className="info-label">
                                RFID Number
                              </Typography>
                              <Typography variant="body1" className="info-value">
<<<<<<< HEAD
                                {driver?.DRIVER_RFID}
=======
                                {rfidNumber}
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                              </Typography>
                            </div>
                          </motion.div>

                          <motion.div
                            className="info-item"
                            variants={itemVariants}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                          >
                            <BadgeIcon className="info-icon" />
                            <div>
                              <Typography variant="body2" className="info-label">
                                Driver Roll Number
                              </Typography>
                              <Typography variant="body1" className="info-value">
<<<<<<< HEAD
                                {driver?.DRIVER_ROLL_NO}
=======
                                {driverRollNumber}
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                              </Typography>
                            </div>
                          </motion.div>

                          <motion.div
                            className="info-item"
                            variants={itemVariants}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                          >
                            <HomeWorkIcon className="info-icon" />
                            <div>
                              <Typography variant="body2" className="info-label">
                                Address
                              </Typography>
                              <Typography variant="body1" className="info-value">
<<<<<<< HEAD
                                {driver?.DRIVER_ADDRESS}
=======
                                {driver.address}
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                              </Typography>
                            </div>
                          </motion.div>

                          <motion.div
                            className="info-item"
                            variants={itemVariants}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                          >
                            <PhoneIcon className="info-icon" />
                            <div>
                              <Typography variant="body2" className="info-label">
                                Phone Number
                              </Typography>
                              <Typography variant="body1" className="info-value">
<<<<<<< HEAD
                                {driver?.DRIVER_PHONE_NUMBER}
=======
                                {driver.phone}
>>>>>>> 05ad71cf71e2bb06dcb0cdd98ff35cd9dda545f9
                              </Typography>
                            </div>
                          </motion.div>
                        </motion.div>
                      </div>
                    )}
                  </Paper>
                </motion.div>

                <motion.div className="action-buttons" variants={itemVariants}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<HomeIcon />}
                    onClick={() => navigate("/dashboard")}
                    className="dashboard-button"
                  >
                    Back to Dashboard
                  </Button>

                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    startIcon={<NfcIcon />}
                    onClick={() => navigate("/rfid-registration")}
                    className="register-button"
                  >
                    Register Another RFID
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RFIDSuccess

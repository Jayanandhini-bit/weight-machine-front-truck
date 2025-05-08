"use client"

import { useState,useRef, useEffect } from "react"
import { data, useNavigate } from "react-router-dom"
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
import "../RFIDRegistration/RFIDRegistration.css"
import rfidImage from "/assets/RFID.png"
import RFIDRoutes from "../../services/rfidApi"
import axios from "axios"
import { dark } from "@mui/material/styles/createPalette"

const RFIDTest = ({ onLogout }) => {
  const navigate = useNavigate()
  const controls = useAnimation()

  // State for RFID detection and form
  const [rfidDetected, setRfidDetected] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [rfid, setRFID] = useState(null)
  const [rfidData, setRFIDData] = useState(null)
  
  const [rfidData, setRFIDData] = useState(null)
  







  //Ref for RFID input ref
  const rfidInputRef  = useRef()
// fetch API
useEffect(() => {
  const getData = async () =>{
    try{
      const response = await RFIDRoutes.getRFIDData();
      
    if(response.success){
        setRFIDData(response)
        console.log(response)
      }
    }
    catch(error){
  console.log(error)
  }

  getData()

},[])

useEffect(()=>{
const filterData = ()=>{
  console.log(rfidData)
  console.log(rfid)
  const checkRFID= rfidData?.filter(data=> data.RFID === rfid)
  if(checkRFID?.length > 0){
    toast.success("Successfully Got RFID Details",{
      position: "top-right",
      autoClose:5000,
      hideProcessBar: false,
      colseOnClick:false,
      pauseOnHover:true,
      draggable:true,
      progress: undefined,
      theme:"dark",
      transition: Bounce,
     })
  }
  else{
    toast.error("RFID not REGISTERED",{
      position: "top-right",
      autoClose:5000,
      hideProcessBar: false,
      colseOnClick:false,
      pauseOnHover:true,
      draggable:true,
      progress: undefined,
      theme:"dark",
      transition: Bounce,
     })
     
     console.log("checkRFID",checkRFID)
  }
}
  filterData()


},[rfid])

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
      console.log(rfidValue)
      if (rfidValue?.length > 0) {
        setFormData((prev) => ({ ...prev, RFID: rfidValue }))
        setRfidDetected(true)
        const checkRFID= rfidData?.filter(data=> data.RFID === rfid)
        console.log(checkRFID)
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

     setRFID(e.target.value)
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
                  <NfcIcon className="rfid-icon" />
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
                            Tap to test your registered card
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
                            value={rfid}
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

export default RFIDTest

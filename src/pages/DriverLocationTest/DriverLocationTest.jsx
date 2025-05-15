"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { TextField, Button, Container, Typography, Box, Paper, Autocomplete, CircularProgress } from "@mui/material"
import { motion } from "framer-motion"
import Header from "../../components/Header/Header"
import Sidebar from "../../components/Sidebar/Sidebar"
import MyLocationIcon from "@mui/icons-material/MyLocation"
import SearchIcon from "@mui/icons-material/Search"
import "./DriverLocationTest.css"
import driverRoutes from "../../services/driverApi"

const DriverLocationTest = ({ onLogout }) => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [loading, setLoading] = useState(false)
  const [filteredDrivers, setFilteredDrivers] = useState([])
  const [mockDriverData, setMockDriverData] = useState(null)
 


  useEffect(() => {
fetchDriverData()
  }, [searchTerm])

  const fetchDriverData= async ()=>{
  const response = await driverRoutes.getDriverApi()
  console.log(response.data)
  setMockDriverData(response.data)
   if (searchTerm) {
        setLoading(true)
        const filtered = response.data.filter(
          (driver) =>
            driver.DRIVER_ID?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.DRIVER_NAME?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.DRIVER_ROLL_NO?.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        setFilteredDrivers(filtered)
        setLoading(false)
      // }, 500)
      // return () => clearTimeout(timeoutId)
    } else {
      setFilteredDrivers([])
    }
    }

  const handleSearch = () => {
    if (selectedDriver) {
      navigate(`/test/driver-location/${selectedDriver.DRIVER_ID}`)
    } else if (searchTerm && filteredDrivers.length > 0) {
      navigate(`/test/driver-location/${filteredDrivers[0].DRIVER_ID}`)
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

  return (
    <div className="dashboard-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
         <div className="container-fluid">
          
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="driver-location-test-container"
          >
            <motion.div variants={itemVariants}>
              <Paper elevation={3} className="search-paper">
                <Box className="search-content">
                  <motion.div
                    variants={itemVariants}
                    className="location-icon-container"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MyLocationIcon className="location-icon" />
                  </motion.div>

                  <Typography variant="h4" component="h1" gutterBottom className="search-title">
                    Driver Location Tracker
                  </Typography>

                  <Typography variant="body1" className="search-description">
                    Enter Driver ID, Name, or Roll Number to track their location in real-time
                  </Typography>

                  <Box className="search-form">
                    <Autocomplete
                      id="driver-search"
                      options={filteredDrivers}
                      getOptionLabel={(option) => `${option.DRIVER_NAME} (${option.DRIVER_ID} - ${option.DRIVER_ROLL_NO})`}
                      loading={loading}
                      onInputChange={(_, newInputValue) => setSearchTerm(newInputValue)}
                      onChange={(_, newValue) => setSelectedDriver(newValue)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Search Driver"
                          variant="outlined"
                          fullWidth
                          InputProps={{
                            ...params.InputProps,
                            endAdornment: (
                              <>
                                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                {params.InputProps.endAdornment}
                              </>
                            ),
                          }}
                        />
                      )}
                      noOptionsText="No drivers found"
                      className="search-input"
                    />

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="search-button-container"
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        onClick={handleSearch}
                        disabled={!searchTerm && !selectedDriver}
                        startIcon={<SearchIcon />}
                        className="search-button"
                      >
                        Track Location
                      </Button>
                    </motion.div>
                  </Box>
                </Box>
              </Paper>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-4">
              <Paper elevation={3} className="driver-info-paper">
                <Typography variant="h6" gutterBottom>
                  Recent Tracked Drivers
                </Typography>
                <Box className="recent-drivers">
                  {mockDriverData && mockDriverData.map((driver) => (
                    <motion.div
                      key={driver.DRIVER_ID}
                      className="recent-driver-item"
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(67, 97, 238, 0.05)" }}
                      onClick={() => {
                        setSelectedDriver(driver)
                        setSearchTerm(driver.DRIVER_NAME)
                      }}
                    >
                      <Box className="driver-avatar">{driver.DRIVER_NAME.charAt(0)}</Box>
                      <Box className="driver-details">
                        <Typography variant="subtitle1">{driver.DRIVER_NAME}</Typography>
                        <Typography variant="body2" color="textSecondary">
                          ID: {driver.DRIVER_ID} | Roll: {driver.DRIVER_ROLL_NO}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </Paper>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DriverLocationTest

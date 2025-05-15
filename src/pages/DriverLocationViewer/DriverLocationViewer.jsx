"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Container, Typography, Box, Paper, Button, CircularProgress, Alert } from "@mui/material"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import Header from "../../components/Header/Header"
import Sidebar from "../../components/Sidebar/Sidebar"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import MyLocationIcon from "@mui/icons-material/MyLocation"
import PauseIcon from "@mui/icons-material/Pause"
import PlayArrowIcon from "@mui/icons-material/PlayArrow"
import Truck from "/assets/milkTruck.png"
import "./DriverLocationViewer.css"
import coordinatesApi from "../../services/cordinatesApi"
import {toast, Bounce} from "react-toastify"


// Fix for Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

// Custom truck marker icon
const customIcon = new L.Icon({
  iconUrl: Truck, 
  iconSize: [50, 50],
  iconAnchor: [25, 50],
  popupAnchor: [0, -50],
})

// Component to recenter map when location changes
function SetViewOnChange({ coords }) {
  const map = useMap()
  useEffect(() => {
    if (coords.lat && coords.lng) {
      map.setView([coords.lat, coords.lng], map.getZoom())
    }
  }, [coords, map])
  return null
}

const DriverLocationViewer = ({ onLogout }) => {
  const { driver_id } = useParams()
  const navigate = useNavigate()
  const { scrollYProgress } = useScroll()
  const scaleAnim = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const opacityAnim = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const springScaleAnim = useSpring(scaleAnim, { stiffness: 100, damping: 30 })
  const springOpacityAnim = useSpring(opacityAnim, { stiffness: 100, damping: 30 })

  const [driverInfo, setDriverInfo] = useState(null)
  const [location, setLocation] = useState({ lat: null, lng: null })
  const [isTracking, setIsTracking] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const watchPositionRef = useRef(null)
  const latlngPrevRef = useRef({ lat: null, lng: null })
  const [addressInfo, setAddressInfo] = useState({
    street: "",
    city: "",
    district: "",
    state: "",
    country: "",
    postalCode: "",
    loading: false,
  })

  // Fetch driver info
  useEffect(() => {
    
    // setTimeout(() => {
      const GetDriverCoordinates = async ()=>{ 
     try{
      const response = await coordinatesApi.getDriverCoordinates()
      const driver = response.data.filter((filterData)=> filterData.DRIVER_ID == driver_id)
      console.log("FilteredDriverCoordinates", driver[0])
      if (driver) {
        setDriverInfo(driver[0])
        setLoading(false)
      } else {
        setError("Driver not found")
        setLoading(false)
      }
     }
     catch(error){
       console.log("Get Driver Coordinates", error)
     }
    
    }
    // }, 1000)
    GetDriverCoordinates()
  }, [driver_id])

  // Start tracking location
  const startTracking = () => {
    setIsTracking(true)
    setError(null)

    if ("geolocation" in navigator) {
      const watchPositionId =  navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          const prev = latlngPrevRef.current

          if (prev.lat !== latitude || prev.lng !== longitude) {
           
            console.log(`Current latitude: ${latitude}, longitude: ${longitude}`)
            // setLocation({ lat: latitude, lng: longitude })
            // latlngPrevRef.current = { lat: latitude, lng: longitude }

        const GetDriverFilteredCoordinates = async ()=>{
          try{
            const response = await coordinatesApi.getDriverFilteredCoordinates(driver_id)
            // console.log("GetDriverFilteredCoordinates", response)
             if(response.success){
                 setLocation({ lat: response.data[0].LATITUDE, lng: response.data[0].LONGITUDE })
                 latlngPrevRef.current = { lat: response.data[0].LATITUDE, lng: response.data[0].LONGITUDE }
                 fetchAddressDetails(response.data[0].LATITUDE, response.data[0].LONGITUDE)
                //  console.log("GetDriverFilteredCoordinates lat & lng", response.data[0].LATITUDE, response.data[0].LONGITUDE)
             }
          }
          catch(error){
              const errorMessage = error.response.data.message;
              toast.error(errorMessage || "Internal server error.", {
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
          }
  
         const UpdateCoordinates = async () => {
             try{
             const response = await coordinatesApi.updateDriverCoordinates(driver_id, {latitude, longitude})
             if(response.success){
            console.log(response.message)
             }
            }
            catch(error){
              const errorMessage = error.response.data.message;
              toast.error(`${errorMessage || "Lat & lng data not updated."}`, {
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
          }
            UpdateCoordinates();
            GetDriverFilteredCoordinates();
            console.log(`Sending location data for driver ${driver_id}: lat=${latitude}, lng=${longitude}`)
          }
        },
        (error) => {
          console.error("Geolocation error:", error)
          setError(`Geolocation error: ${error.message}`)
          setIsTracking(false)
        },
        {
          enableHighAccuracy: true,
          maximumAge: 0,
          timeout: 10000,
        },
      )
      watchPositionRef.current = watchPositionId
    } else {
      setError("Geolocation is not supported by your browser")
      setIsTracking(false)
    }
  }

  // Stop tracking location
  const stopTracking = () => {
    if (watchPositionRef.current !== null) {
      navigator.geolocation.clearWatch(watchPositionRef.current)
      watchPositionRef.current = null
      setIsTracking(false)
      console.log("Live coordinates tracking stopped")
    }
  }

  // Fetch address details from coordinates
  const fetchAddressDetails = async (lat, lng) => {
    setAddressInfo((prev) => ({ ...prev, loading: true }))
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        {
          headers: {
            "Accept-Language": "en-US,en;q=0.9",
            "User-Agent": "DriverLocationTracker/1.0",
          },
        },
      )

      if (!response.ok) {
        throw new Error("Failed to fetch address")
      }

      const data = await response.json()

      setAddressInfo({
        street: data.address.road || data.address.pedestrian || data.address.street || "",
        city: data.address.city || data.address.town || data.address.village || "",
        district: data.address.suburb || data.address.neighbourhood || data.address.district || "",
        state: data.address.state || "",
        country: data.address.country || "",
        postalCode: data.address.postcode || "",
        loading: false,
      })

      console.log("Address details fetched:", data)
    } catch (error) {
      console.error("Error fetching address:", error)
      setAddressInfo((prev) => ({ ...prev, loading: false }))
    }
  }

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (watchPositionRef.current !== null) {
        navigator.geolocation.clearWatch(watchPositionRef.current)
      }
    }
  }, [])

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
            className="driver-location-viewer-container"
          >
            <motion.div variants={itemVariants} className="mb-3">
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/test/driver-location")}
                className="back-button"
              >
                Back to Search
              </Button>
            </motion.div>

            {loading ? (
              <Box className="loading-container">
                <CircularProgress />
                <Typography variant="h6" className="mt-3">
                  Loading driver information...
                </Typography>
              </Box>
            ) : error ? (
              <Alert severity="error" className="mb-4">
                {error}
              </Alert>
            ) : (
              <>
                <motion.div variants={itemVariants}>
                  <Paper elevation={3} className="driver-info-paper mb-4">
                    <Box className="driver-header">
                      <Box className="driver-avatar-large">{driverInfo?.DRIVER_NAME?.charAt(0)}</Box>
                      <Box className="driver-header-info">
                        <Typography variant="h5" component="h1">
                          {driverInfo?.DRIVER_NAME}
                        </Typography>
                        <Typography variant="body1" color="textSecondary">
                          ID: {driverInfo?.DRIVER_ID} | Roll No: {driverInfo?.DRIVER_ROLL_NO}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  style={{
                    scale: springScaleAnim,
                    opacity: springOpacityAnim,
                  }}
                >
                  <Paper elevation={3} className="map-container-paper">
                    <Box className="map-header">
                      <Typography variant="h6">Live Location Tracker</Typography>
                      <Box className="map-actions">
                        {isTracking ? (
                          <Button
                            variant="outlined"
                            color="error"
                            startIcon={<PauseIcon />}
                            onClick={stopTracking}
                            className="tracking-button"
                          >
                            Stop Tracking
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            color="primary"
                            startIcon={<PlayArrowIcon />}
                            onClick={startTracking}
                            className="tracking-button"
                          >
                            Start Tracking
                          </Button>
                        )}
                      </Box>
                    </Box>

                    <Box className="map-wrapper">
                      {location.lat && location.lng ? (
                        <MapContainer
                          center={[location.lat, location.lng]}
                          zoom={17}
                          style={{ height: "100%", width: "100%" }}
                          className="leaflet-map"
                        >
                          <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          />
                          <Marker position={[location.lat, location.lng]} icon={customIcon}>
                            <Popup>
                              <div className="location-popup">
                                <strong>{driverInfo?.DRIVER_NAME}</strong>
                                <p>Current Truck Location</p>
                                {addressInfo.street && (
                                  <p className="address-line">
                                    {addressInfo.street}
                                    <br />
                                    {addressInfo.city}
                                    {addressInfo.district ? `, ${addressInfo.district}` : ""}
                                    <br />
                                    {addressInfo.state}, {addressInfo.country} {addressInfo.postalCode}
                                  </p>
                                )}
                              </div>
                            </Popup>
                          </Marker>
                          <SetViewOnChange coords={location} />
                        </MapContainer>
                      ) : (
                        <Box className="map-placeholder">
                          <MyLocationIcon className="map-placeholder-icon" />
                          <Typography variant="h6" className="mt-3">
                            {isTracking ? "Acquiring location..." : "Click 'Start Tracking' to view location"}
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    <Box className="location-details">
                      <Box className="location-detail-item">
                        <Typography variant="subtitle2">Driver ID</Typography>
                        <Typography variant="body1" className="location-value">
                          {driverInfo?.DRIVER_ID}
                        </Typography>
                      </Box>

                      {addressInfo.loading ? (
                        <Box className="address-loading">
                          <CircularProgress size={20} />
                          <Typography variant="body2" className="ml-2">
                            Loading address...
                          </Typography>
                        </Box>
                      ) : (
                        <>
                          <Box className="location-detail-item">
                            <Typography variant="subtitle2">Address</Typography>
                            <Typography variant="body1" className="location-value">
                              {addressInfo.street || "Not available"}
                            </Typography>
                          </Box>

                          <Box className="location-detail-item">
                            <Typography variant="subtitle2">City/District</Typography>
                            <Typography variant="body1" className="location-value">
                              {addressInfo.city
                                ? `${addressInfo.city}${addressInfo.district ? `, ${addressInfo.district}` : ""}`
                                : "Not available"}
                            </Typography>
                          </Box>

                          <Box className="location-detail-item">
                            <Typography variant="subtitle2">State/Country</Typography>
                            <Typography variant="body1" className="location-value">
                              {addressInfo.state
                                ? `${addressInfo.state}, ${addressInfo.country}`
                                : addressInfo.country || "Not available"}
                            </Typography>
                          </Box>

                          <Box className="location-detail-item">
                            <Typography variant="subtitle2">Postal Code</Typography>
                            <Typography variant="body1" className="location-value">
                              {addressInfo.postalCode || "Not available"}
                            </Typography>
                          </Box>

                          <Box className="location-detail-item">
                            <Typography variant="subtitle2">Coordinates</Typography>
                            <Typography variant="body1" className="location-value coordinates">
                              {location.lat && location.lng
                                ? `${location.lat}, ${location.lng}`
                                : "Not available"}
                            </Typography>
                          </Box>
                        </>
                      )}
                    </Box>
                  </Paper>
                </motion.div>

                <motion.div variants={itemVariants} className="mt-4">
                  <Paper elevation={3} className="tracking-info-paper">
                    <Typography variant="h6" gutterBottom>
                      Tracking Information
                    </Typography>
                    <Box className="tracking-info-content">
                      <Box className="tracking-info-item">
                        <Typography variant="subtitle2">Status</Typography>
                        <Typography
                          variant="body1"
                          className={`tracking-status ${isTracking ? "tracking-active" : "tracking-inactive"}`}
                        >
                          {isTracking ? "Active" : "Inactive"}
                        </Typography>
                      </Box>
                      <Box className="tracking-info-item">
                        <Typography variant="subtitle2">Last Updated</Typography>
                        <Typography variant="body1">
                          {location.lat && location.lng ? new Date().toLocaleTimeString() : "Never"}
                        </Typography>
                      </Box>
                      <Box className="tracking-info-item">
                        <Typography variant="subtitle2">Accuracy</Typography>
                        <Typography variant="body1">High (GPS)</Typography>
                      </Box>
                    </Box>
                  </Paper>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default DriverLocationViewer

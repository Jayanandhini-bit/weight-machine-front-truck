"use client"

import { useState, useMemo, useEffect} from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  TextField,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  Tooltip,
  Avatar,
  Typography, // Import Typography
} from "@mui/material"
import { toast, ToastContainer, Bounce} from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

// Icons
import SearchIcon from "@mui/icons-material/Search"
import RefreshIcon from "@mui/icons-material/Refresh"
import FileDownloadIcon from "@mui/icons-material/FileDownload"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import EditIcon from "@mui/icons-material/Edit"
import PersonIcon from "@mui/icons-material/Person"
import HomeIcon from "@mui/icons-material/Home"
import BadgeIcon from "@mui/icons-material/Badge"
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera"
import FilterListIcon from "@mui/icons-material/FilterList"
import ClearIcon from "@mui/icons-material/Clear"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./DriverDetails.css"
import axios from "axios"

// Sample data for demo


const DriverDetails = ({ onLogout }) => {
  // State for driver data
  const [driverData, setDriverData] = useState(null)
  const [loading, setLoading] = useState(false)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Filter state
  const [searchTerm, setSearchTerm] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [currentDriverId,setCurrentDriverId] = useState(null)

  // Modal state
  const [updateModalOpen, setUpdateModalOpen] = useState(false)
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [formData, setFormData] = useState({
    DriverName: "",
    DriverAge:"",
    DriverPhoneNumber:"",
    DriverAddress: "",
    DriverLicenseNumber: "",
    DriverRFID: "",
    DriverPhoto: null,
  })
  const [photoPreview, setPhotoPreview] = useState(null)
  const [fileInputRef] = useState(null)
  const base64Prefix = "data:image/png;base64,"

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

  useEffect(()=>{
    const token =localStorage.getItem("token")
    const Getdriverdetails =async ()=>{
      try{
        const response =await axios.get("http://127.0.0.1:5003/get/driver/details",{
          headers : {"Content-Type":"application/json","Authorization": token}
        })
        console.log(response.data.data)
        setDriverData(response.data.data)
      }
      catch(error){
        toast.error("Unable to load driver detail's", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        })
      }
    }
    Getdriverdetails()
    
  },[loading]) 

  // Apply filters to data
  const filteredData = useMemo(() => {
    return driverData?.filter((driver) => {
      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        driver.DRIVER_NAME.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.DRIVER_AGE.includes(searchTerm) ||
        driver.DRIVER_LICENSE_NUMBER.includes(searchTerm) ||
        driver.DRIVER_RFID.includes(searchTerm) ||
        driver.DRIVER_ADDRESS.toLowerCase().includes(searchTerm.toLowerCase())

      // Date range filter
      let matchesDateRange = true
      if (startDate && endDate) {
        const driverDate = new Date(driver.INSERT_TIME)
        const start = new Date(startDate)
        const end = new Date(endDate)
        // Set end date to end of day
        end.setHours(23, 59, 59, 999)
        matchesDateRange = driverDate >= start && driverDate <= end
      } else if (startDate) {
        const driverDate = new Date(driver.INSERT_TIME)
        const start = new Date(startDate)
        matchesDateRange = driverDate >= start
      } else if (endDate) {
        const driverDate = new Date(driver.INSERT_TIME)
        const end = new Date(endDate)
        // Set end date to end of day
        end.setHours(23, 59, 59, 999)
        matchesDateRange = driverDate <= end
      }

      return matchesSearch && matchesDateRange
    })
  }, [driverData, searchTerm, startDate, endDate])

  // Get current items for pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredData?.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredData?.length / itemsPerPage)

  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  // Go to next page
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  // Go to previous page
  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  // Handle items per page change
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1) // Reset to first page when changing items per page
  }

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1) // Reset to first page when searching
  }

  // Handle date filter changes
  const handleStartDateChange = (e) => {
    setStartDate(e.target.value)
    setCurrentPage(1) // Reset to first page when filtering
  }

  const handleEndDateChange = (e) => {
    setEndDate(e.target.value)
    setCurrentPage(1) // Reset to first page when filtering
  }

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("")
    setStartDate("")
    setEndDate("")
    setCurrentPage(1)
  }

  // Refresh data
  const refreshData = () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast.success("Data refreshed successfully!", {
        position: "top-right",
        autoClose: 3000,
      })
    }, 1000)
  }

  // Export to CSV
  const exportToCSV = () => {
    // Create CSV content
    const headers = ["DRIVER_ID", "DRIVER_NAME","DRIVER_AGE", "DRIVER_ADDRESS","DRIVER_LICENSE_NUMBER", "DRIVER_RFID", "INSERT_TIME"]
    const csvContent =
      headers.join(",") +
      "\n" +
      filteredData
        .map(
          (driver) =>
            `${driver.DRIVER_ID},"${driver.DRIVER_NAME}","${driver.DRIVER_AGE}","${driver.DRIVER_ADDRESS}",${driver.DRIVER_LICENSE_NUMBER},${driver.DRIVER_RFID},,"${driver.INSERT_TIME}"`,
        )
        .join("\n")

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", "driver_details.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast.success("Data exported successfully!", {
      position: "top-right",
      autoClose: 3000,
    })
  }

  // Delete driver
  const deleteDriver = async (id) => {
    try{
          const token=localStorage.getItem("token")
          const response=await axios.delete(`http://127.0.0.1:5003/delete/driver/details/${id}`,{
            headers:{
              "Content-Type":"application/json",
              "Authorization":token
            }
          })
          console.log(response)
           if(response.data?.success){ 
              setLoading(true)
   
              setTimeout(() => {
               // In a real app, you would fetch fresh data here
               setLoading(false)
               toast.success("Driver detail's deleted successfully!", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Bounce,
      })
             }, 1000)
            }
          
    }
    catch(error){
      if(error.response?.status == 404){
        toast.error("Driver detail's not found",{position:"top-right",autoclose:3000,  hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Bounce,})
       }
       else if(error.response?.status == 500){
        toast.error("Internal server error",{position:"top-right",autoClose:3000,  hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true, theme: "dark",
          transition: Bounce,})
         
       }
       else{
        toast.error("Please try again later.Something error occured.", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Bounce,
        })
      }
    }
   
  }

  // Generate a random 8-digit RFID
  const generateRFID = () => {
    const rfid = Math.floor(10000000 + Math.random() * 90000000).toString()
    setFormData((prev) => ({
      ...prev,
      DriverRFID: rfid,
    }))
  }

  // Open update modal
  const openUpdateModal = (driver) => {
    setSelectedDriver(driver)
    setPhotoPreview(driver.DRIVER_PHOTO)
    setCurrentDriverId(driver.DRIVER_ID)
    setFormData({
      DriverName: driver.DRIVER_NAME,
      DriverAge: driver.DRIVER_AGE,
      DriverAddress: driver.DRIVER_ADDRESS,
      DriverLicenseNumber: driver.DRIVER_LICENSE_NUMBER,
      DriverRFID: driver.DRIVER_RFID,
      DriverPhoto: photoPreview,
    })
    setValidation({
      DriverName: {
        valid: true,
        error: "",
        touched: true,
      },
      DriverAge: {
        valid: true,
        error: "",
        touched: true,
      },
      DriverAddress: {
        valid: true,
        error: "",
        touched: true,
      },
      DriverLicenseNumber: {
        valid: true,
        error: "",
        touched: true,
      },
    })
    setUpdateModalOpen(true)
  }

  // Close update modal
  const closeUpdateModal = () => {
    setUpdateModalOpen(false)
    setSelectedDriver(null)
    setPhotoPreview(null)
  }

  // Handle form input change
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
      const file = e.target.files[0]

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
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result.split(",")[1])
        setFormData({
          ...formData,
          DriverPhoto: reader.result.split(",")[1],
        })
  
        console.log()
      }
      reader.readAsDataURL(file)
    }
  }

  // Validate individual field
  const validateField = (name, value) => {
    let isValid = false
    let error = ""

    if (name === "DriverName") {
      isValid = value.trim().length >= 3
      error = isValid ? "" : "Driver name must be at least 3 characters"
    }else if (name === "DriverAge") {
      isValid = (value.trim().length >= 2 && value.trim().length <= 2) && (value.trim() >= 18)
      error = isValid ? "" : "Age must be greater than 18"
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
  const isFormValid = validation.DriverName.valid && validation.DriverAge.valid && validation.DriverAddress.valid && validation.DriverLicenseNumber.valid
  
  // Handle update form submission
  const handleUpdateSubmit =async () => {
   
      if (isFormValid && selectedDriver) {
        try{

        const token=localStorage.getItem("token")
        const response=await axios.put(`http://127.0.0.1:5003/update/driver/details/${currentDriverId}`,formData,{
         headers:{
           "Content-Type":"application/json",
           "Authorization":token
         }
        })
        if (response.data?.success){
       
       
          closeUpdateModal()
          setLoading(true)
         setTimeout(()=>{
          setLoading(false)
          toast.success("Driver detail's updated successfully!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
           transition: Bounce,
          })
         },1000)
        
        }
      
      } 
      catch(error){
      if (error.response.status == 404){
          toast.error("Driver detail's not found.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
            transition: Bounce,
          })
        }
        else if (error.response.status == 500){
          toast.error("Internal server error.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
            transition: Bounce,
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
            theme: "dark",
            transition: Bounce,
          })
        }
      }
        

    }
    else {
      toast.error("Please fix the errors in the form", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
        transition: Bounce,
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

  const tableRowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeInOut",
      },
    }),
    hover: {
      backgroundColor: "rgba(67, 97, 238, 0.05)",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
      scale: 1.005,
      transition: {
        duration: 0.2,
      },
    },
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
      transition: {
        type: "spring",
        stiffness: 400,
      },
    },
    tap: {
      scale: 0.95,
    },
  }

  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <motion.div
            className="driver-details-container"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="driver-details-header" variants={itemVariants}>
              <div className="d-flex align-items-center">
                <PersonIcon className="driver-icon me-2" />
                <h2 className="mb-0">Driver Details</h2>
              </div>
              <p className="text-muted mb-0">Manage and view all registered drivers</p>
            </motion.div>

            <motion.div className="driver-details-actions" variants={itemVariants}>
              <div className="search-container">
                <TextField
                  placeholder="Search by name, age, licensenumber, RFID or address..."
                  variant="outlined"
                  fullWidth
                  value={searchTerm}
                  onChange={handleSearchChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    endAdornment: searchTerm && (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setSearchTerm("")}>
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      </InputAdornment>
                    ),
                    className: "search-input",
                  }}
                />
                <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => setShowFilters(!showFilters)}
                    startIcon={<FilterListIcon />}
                    className="filter-button"
                  >
                    {showFilters ? "Hide Filters" : "Show Filters"}
                  </Button>
                </motion.div>
              </div>

              <div className="action-buttons">
                <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                  <Tooltip title="Refresh data">
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={refreshData}
                      startIcon={<RefreshIcon />}
                      className="action-button"
                      disabled={loading}
                    >
                      {loading ? "Refreshing..." : "Refresh"}
                    </Button>
                  </Tooltip>
                </motion.div>

                <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                  <Tooltip title="Export to CSV">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={exportToCSV}
                      startIcon={<FileDownloadIcon />}
                      className="action-button"
                    >
                      Export
                    </Button>
                  </Tooltip>
                </motion.div>
              </div>
            </motion.div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  className="filter-container"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="date-filters">
                    <div className="date-input-container">
                      <label htmlFor="start-date">From Date</label>
                      <input
                        id="start-date"
                        type="date"
                        className="form-control date-input"
                        value={startDate}
                        onChange={handleStartDateChange}
                      />
                    </div>
                    <div className="date-input-container">
                      <label htmlFor="end-date">To Date</label>
                      <input
                        id="end-date"
                        type="date"
                        className="form-control date-input"
                        value={endDate}
                        onChange={handleEndDateChange}
                      />
                    </div>
                    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={clearFilters}
                        startIcon={<ClearIcon />}
                        className="clear-button"
                      >
                        Clear Filters
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div className="driver-details-table-container" variants={itemVariants}>
              <div className="table-container">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Loading driver data...</p>
                  </div>
                ) : filteredData?.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No driver data available</p>
                  </div>
                ) : (
                  <table className="table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Photo</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Address</th>
                        <th>License Number</th>
                        <th>RFID</th>
                        <th>Insert Time</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems && currentItems.map((driver, index) => (
                        <motion.tr
                          key={driver.DRIVER_ID}
                          custom={index}
                          initial="hidden"
                          animate="visible"
                          whileHover="hover"
                          variants={tableRowVariants}
                        >
                          <td>{driver.DRIVER_ID}</td>
                          <td>
                            <Avatar src={`${base64Prefix}${driver.DRIVER_PHOTO}`} alt={driver.DRIVER_NAME} className="driver-avatar" />
                          </td>
                          <td>{driver.DRIVER_NAME}</td>
                          <td>{driver.DRIVER_AGE}</td>
                          <td className="address-cell">{driver.DRIVER_ADDRESS}</td>
                          <td >{driver.DRIVER_LICENSE_NUMBER}</td>
                          <td>{driver.DRIVER_RFID}</td>
                          <td>{new Date(driver.INSERT_TIME).toLocaleString()}</td>
                          <td>
                            <div className="row-actions">
                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <Tooltip title="Edit driver">
                                  <IconButton
                                    color="primary"
                                    size="small"
                                    onClick={() => openUpdateModal(driver)}
                                    className="edit-button"
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </motion.div>
                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <Tooltip title="Delete driver">
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => deleteDriver(driver.DRIVER_ID)}
                                    className="delete-button"
                                  >
                                    <DeleteOutlineIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </motion.div>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Pagination controls */}
              {filteredData?.length > 0 && (
                <div className="pagination-container d-flex justify-content-between align-items-center mt-4">
                  <div className="items-per-page d-flex align-items-center">
                    <span className="me-2">Show:</span>
                    <FormControl variant="outlined" size="small" style={{ width: "100px" }}>
                      <Select value={itemsPerPage} onChange={handleItemsPerPageChange} className="items-select">
                        <MenuItem value={5}>5</MenuItem>
                        <MenuItem value={10}>10</MenuItem>
                        <MenuItem value={20}>20</MenuItem>
                        <MenuItem value={30}>30</MenuItem>
                        <MenuItem value={50}>50</MenuItem>
                      </Select>
                    </FormControl>
                  </div>

                  <div className="pagination-info text-muted">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of{" "}
                    {filteredData.length} entries
                  </div>

                  <div className="pagination-controls d-flex align-items-center">
                    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className="page-button"
                      >
                        Prev
                      </Button>
                    </motion.div>

                    <div className="pagination-pages d-flex">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        // Logic to show pages around current page
                        let pageNum
                        if (totalPages <= 5) {
                          pageNum = i + 1
                        } else if (currentPage <= 3) {
                          pageNum = i + 1
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i
                        } else {
                          pageNum = currentPage - 2 + i
                        }

                        return (
                          <motion.div key={pageNum} variants={buttonVariants} whileHover="hover" whileTap="tap">
                            <Button
                              variant={currentPage === pageNum ? "contained" : "outlined"}
                              color="primary"
                              size="small"
                              onClick={() => paginate(pageNum)}
                              className="page-number-button mx-1"
                            >
                              {pageNum}
                            </Button>
                          </motion.div>
                        )
                      })}
                    </div>

                    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className="page-button"
                      >
                        Next
                      </Button>
                    </motion.div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Update Modal */}
      <Dialog
        open={updateModalOpen}
        onClose={closeUpdateModal}
        maxWidth="md"
        fullWidth
        PaperProps={{
          className: "update-modal",
        }}
      >
        <DialogTitle className="update-modal-title">
          <div className="d-flex align-items-center">
            <PersonIcon className="me-2" />
            Update Driver Details
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="update-form">
            <div className="row">
              <div className="col-md-8">
                <TextField
                  label="Driver Name"
                  variant="outlined"
                  fullWidth
                  name="DriverName"
                  value={formData.DriverName}
                  onChange={handleChange}
                  error={validation.DriverName.touched && !validation.DriverName.valid}
                  helperText={validation.DriverName.touched ? validation.DriverName.error : "Enter driver's full name"}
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

                <TextField
                  label="Driver Age"
                  variant="outlined"
                  fullWidth
                  name="DriverAge"
                  value={formData.DriverAge}
                  onChange={handleChange}
                  error={validation.DriverAge.touched && !validation.DriverAge.valid}
                  helperText={validation.DriverAge.touched ? validation.DriverAge.error : "Please enter age above 18"}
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

                <TextField
                  label="Driver License Number"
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
                      : "Enter driver's complete address"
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
              </div>
              <div className="col-md-4">
                <div className="photo-upload-container">
                  <Typography variant="subtitle1" className="mb-2">
                    Driver Photo
                  </Typography>
                  <div className="photo-preview-wrapper">
                    {photoPreview ? (
                      <div className="photo-preview-container">
                        <Avatar src={`${base64Prefix}${photoPreview}`} alt="Driver" className="photo-preview" variant="rounded" />
                        <div className="photo-actions">
                          <Tooltip title="Change photo">
                            <IconButton
                              color="primary"
                              onClick={() => document.getElementById("update-photo-input").click()}
                              className="photo-action-button"
                            >
                              <PhotoCameraIcon />
                            </IconButton>
                          </Tooltip>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="photo-placeholder"
                        onClick={() => document.getElementById("update-photo-input").click()}
                      >
                        <PhotoCameraIcon className="photo-icon" />
                        <Typography variant="body2" className="photo-text">
                          Click to upload
                        </Typography>
                      </div>
                    )}
                    <input id="update-photo-input" type="file" hidden onChange={handlePhotoChange} accept="image/*" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions className="update-modal-actions">
          <Button onClick={closeUpdateModal} color="secondary" variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleUpdateSubmit}
            color="primary"
            variant="contained"
            disabled={!isFormValid}
            className="update-button"
          >
            Update Driver
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  )
}

export default DriverDetails

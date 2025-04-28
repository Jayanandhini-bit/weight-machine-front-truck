"use client"

import { useState, useMemo, useEffect } from "react"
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
  InputLabel,
  Tooltip,
  FormHelperText,
} from "@mui/material"
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns"
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers"
import { toast,Bounce, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"

// Icons
import GroupWorkIcon from "@mui/icons-material/GroupWork";
import SearchIcon from "@mui/icons-material/Search"
import RefreshIcon from "@mui/icons-material/Refresh"
import FileDownloadIcon from "@mui/icons-material/FileDownload"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import EditIcon from "@mui/icons-material/Edit"
import LocalShippingIcon from "@mui/icons-material/LocalShipping"
import ScaleIcon from "@mui/icons-material/Scale"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"
import FilterListIcon from "@mui/icons-material/FilterList"
import ClearIcon from "@mui/icons-material/Clear"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./TruckDetails.css"
import axios from "axios"



const TruckDetails = ({ onLogout }) => {
  // State for truck data
  const [truckData, setTruckData] = useState(null)
  const [loading, setLoading] = useState(false)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Filter state
  const [searchTerm, setSearchTerm] = useState("")
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  // Modal state
  const [updateModalOpen, setUpdateModalOpen] = useState(false)
  const [selectedTruck, setSelectedTruck] = useState(null)
  const [truckId,setTruckId] =useState(null)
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

  // Apply filters to data
  const filteredData = useMemo(() => {
    return truckData?.filter((truck) => {
      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        truck.TRUCK_NUMBER.toLowerCase().includes(searchTerm.toLowerCase()) ||
        truck.TRUCK_CAPACITY.toString().includes(searchTerm) ||
        truck.TRUCK_SELECT.toLowerCase().includes(searchTerm.toLowerCase())

      // Date range filter
      let matchesDateRange = true
      if (startDate && endDate) {
        const truckDate = new Date(truck.INSERT_TIME)
        matchesDateRange = truckDate >= startDate && truckDate <= endDate
      } else if (startDate) {
        const truckDate = new Date(truck.INSERT_TIME)
        matchesDateRange = truckDate >= startDate
      } else if (endDate) {
        const truckDate = new Date(truck.INSERT_TIME)
        matchesDateRange = truckDate <= endDate
      }

      return matchesSearch && matchesDateRange
    })
  }, [truckData, searchTerm, startDate, endDate])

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
  const handleStartDateChange = (date) => {
    setStartDate(date)
    setCurrentPage(1) // Reset to first page when filtering
  }

  const handleEndDateChange = (date) => {
    setEndDate(date)
    setCurrentPage(1) // Reset to first page when filtering
  }

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("")
    setStartDate(null)
    setEndDate(null)
    setCurrentPage(1)
  }

  // Refresh data
  const refreshData = () => {
    setLoading(true)
    setTimeout(() => {
      // In a real app, you would fetch fresh data here
      setLoading(false)
      toast.success("Data refreshed successfully!", {
        position: "top-right",
        autoClose: 3000,
      })
    }, 1000)
  }

  // Export to Excel
  const exportToExcel = () => {
    const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8"
    const fileExtension = ".xlsx"

    // Use the filtered data for export
    const ws = XLSX.utils.json_to_sheet(filteredData)
    const wb = { Sheets: { data: ws }, SheetNames: ["data"] }
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" })
    const data = new Blob([excelBuffer], { type: fileType })
    saveAs(data, "truck_details" + fileExtension)

    toast.success("Data exported successfully!", {
      position: "top-right",
      autoClose: 3000,
    })
  }

  // Delete truck
  const deleteTruck = async (id) => {
  try
{
  const token =localStorage.getItem("token")
  const response = await axios.delete(`http://127.0.0.1:5002/add/truck_details/${id}`,{
    headers:{"Authorization":token,
    }
  })
  console.log(response.data)
  if(response.data?.success)
  {
    setLoading(true)
   
    
     setTimeout(() => {
      // In a real app, you would fetch fresh data here
      setLoading(false)
      toast.success("Deleted successfully",{
        position: "top-right",
        autoclose:3000,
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
    toast.error("Truck Not Found",{position:"top-right",autoclose:3000})
   }
   else if(error.response?.status == 500){
    toast.error("Internal server error",{position:"top-right",autoClose:3000})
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



    // if (window.confirm("Are you sure you want to delete this truck?")) {
    //   setTruckData(truckData.filter((truck) => truck.Truck_ID !== id))
    //   toast.success("Truck deleted successfully!", {
    //     position: "top-right",
    //     autoClose: 3000,
    //   })
    // }
  }

  // Open update modal
  const openUpdateModal = (truck) => {
    setSelectedTruck(truck)
    setFormData({
      TruckNumber: truck.TRUCK_NUMBER,
      TruckCapacity: truck.TRUCK_CAPACITY.toString(),
      TruckSelect: truck.TRUCK_SELECT,
    })
    setTruckId(truck.TRUCK_ID)
    setValidation({
      TruckNumber: {
        valid: true,
        error: "",
        touched: true,
      },
      TruckCapacity: {
        valid: true,
        error: "",
        touched: true,
      },
      TruckSelect: {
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
    setSelectedTruck(null)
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

  // Validate individual field
  const validateField = (name, value) => {
    let isValid = false
    let error = ""

    if (name === "TruckNumber") {
      // Validate truck number format (e.g., TN-01-AB-1234)
      const TruckNumberRegex = /^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/
      isValid = TruckNumberRegex.test(value)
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

  // Handle update form submission
  const handleUpdateSubmit = async () => {
    if (isFormValid && selectedTruck) {
    try{
      const token = localStorage.getItem("token")
      const response = await axios.put(`http://127.0.0.1:5002/update/truck_details/${truckId}`,formData,{headers:{
        "Authorization": token,
        "Content-Type":"application/json"
      }})
      
      if (response.data?.success){
       
       
        closeUpdateModal()
        setLoading(true)
       setTimeout(()=>{
        setLoading(false)
        toast.success("Truck updated successfully!", {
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
      if (error.response.status == 400){
        toast.error("At least one of TruckNumber or TruckCapacity is required.", {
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
      else if (error.response.status == 404){
        toast.error("Truck not found", {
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
    } else {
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



 useEffect(()=>{
  async function GetTruckData(){
        try{
            const token = localStorage.getItem("token")

            const response = await axios.get("http://127.0.0.1:5002/get/truck_data",{
                headers:{
                    "Authorization": token,
                    "Content-Type": "application/json"
                }
            })
            setTruckData(response.data.data)
        }
    
        catch (error){ toast.error("Unable to load vehicle detail's", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        })}

    }
    GetTruckData()

 },[loading])




  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <motion.div
            className="truck-details-container"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="truck-details-header" variants={itemVariants}>
              <div className="d-flex align-items-center">
                <LocalShippingIcon className="truck-icon me-2" />
                <h2 className="mb-0">Truck Details</h2>
              </div>
              <p className="text-muted mb-0">Manage and view all registered trucks</p>
            </motion.div>

            <motion.div className="truck-details-actions" variants={itemVariants}>
              <div className="search-container">
                <TextField
                  placeholder="Search by truck number, capacity or union/hire..."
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
                  <Tooltip title="Export to Excel">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={exportToExcel}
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
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        label="From Date"
                        value={startDate}
                        onChange={handleStartDateChange}
                        renderInput={(params) => <TextField {...params} className="date-picker" />}
                        className="date-picker"
                      />
                      <DatePicker
                        label="To Date"
                        value={endDate}
                        onChange={handleEndDateChange}
                        renderInput={(params) => <TextField {...params} className="date-picker" />}
                        className="date-picker"
                      />
                    </LocalizationProvider>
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

            <motion.div className="truck-details-table-container" variants={itemVariants}>
              <div className="table-container">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Loading truck data...</p>
                  </div>
                ) : filteredData?.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No truck data available</p>
                  </div>
                ) : (
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Truck ID</th>
                        <th>Truck Number</th>
                        <th>Capacity (tons)</th>
                        <th>Union/Hire</th>
                        <th>Insert Time</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems && currentItems.map((truck, index) => (
                        <motion.tr
                          key={truck.Truck_ID}
                          custom={index}
                          initial="hidden"
                          animate="visible"
                          whileHover="hover"
                          variants={tableRowVariants}
                        >
                          <td>{truck.TRUCK_ID}</td>
                          <td>{truck.TRUCK_NUMBER}</td>
                          <td>{truck.TRUCK_CAPACITY} tons</td>
                          <td>{truck.TRUCK_SELECT}</td>
                          <td>{new Date(truck.INSERT_TIME).toLocaleString()}</td>
                          <td>
                            <div className="row-actions">
                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <Tooltip title="Edit truck">
                                  <IconButton
                                    color="primary"
                                    size="small"
                                    onClick={() => openUpdateModal(truck)}
                                    className="edit-button"
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                
                                </Tooltip>
                              </motion.div>
                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <Tooltip title="Delete truck">
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => deleteTruck(truck.TRUCK_ID)}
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
        maxWidth="sm"
        fullWidth
        PaperProps={{
          className: "update-modal",
        }}
      >
        <DialogTitle className="update-modal-title">
          <div className="d-flex align-items-center">
            <LocalShippingIcon className="me-2" />
            Update Truck Details
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="update-form">
            <TextField
              label="Truck Number"
              variant="outlined"
              fullWidth
              name="TruckNumber"
              value={formData.TruckNumber}
              onChange={handleChange}
              error={validation.TruckNumber.touched && !validation.TruckNumber.valid}
              helperText={validation.TruckNumber.touched ? validation.TruckNumber.error : "Format: XX-00-XX-0000"}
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
                className: "update-input",
              }}
              className="mb-4"
            />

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
                validation.TruckCapacity.touched ? validation.TruckCapacity.error : "Enter the maximum capacity in tons"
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
                className: "update-input",
              }}
               className="mb-4"
            />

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
                        endAdornment: validation.TruckSelect.touched && (
                          <InputAdornment position="end">
                            {validation.TruckSelect.valid ? (
                              <CheckCircleOutlineIcon className="valid-icon" />
                            ) : (
                              <ErrorOutlineIcon className="error-icon" />
                            )}
                          </InputAdornment>
                        ),
                        className: "update-input",
                      }}
                      className="union-hire-field"
                    >
                      <MenuItem value="Hire">Hire</MenuItem>
                      <MenuItem value="Union">Union</MenuItem>
                    </TextField>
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
            Update Truck
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  )
}

export default TruckDetails

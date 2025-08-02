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
  Tooltip,
} from "@mui/material"
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns"
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers"
import { toast, Bounce, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"

// Icons
import SearchIcon from "@mui/icons-material/Search"
import RefreshIcon from "@mui/icons-material/Refresh"
import FileDownloadIcon from "@mui/icons-material/FileDownload"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import EditIcon from "@mui/icons-material/Edit"
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter"
import ScaleIcon from "@mui/icons-material/Scale"
import Inventory2Icon from "@mui/icons-material/Inventory2"
import ThermostatIcon from "@mui/icons-material/Thermostat"
import WaterDropIcon from "@mui/icons-material/WaterDrop"
import ScienceIcon from "@mui/icons-material/Science"
import SpeedIcon from "@mui/icons-material/Speed"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import LocalDrinkIcon from "@mui/icons-material/LocalDrink"
import FilterListIcon from "@mui/icons-material/FilterList"
import ClearIcon from "@mui/icons-material/Clear"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./BMCDailyDetails.css"
import bmcdailyRoutes from "../../services/bmcdailyreport"

const BMCDailyDetails = ({ onLogout }) => {
  // State for BMC daily data
  const [bmcDailyData, setBmcDailyData] = useState([])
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
  const [selectedBMCDaily, setSelectedBMCDaily] = useState(null)
  const [bmcDailyId, setBmcDailyId] = useState(null)
  const [formData, setFormData] = useState({
    bmcCode: "",
    bmcName: "",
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

  // Apply filters to data
  const filteredData = useMemo(() => {
    return bmcDailyData?.filter((bmcDaily) => {
      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        bmcDaily.BMC_CODE.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bmcDaily.BMC_NAME.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bmcDaily.BMC_ID.toString().includes(searchTerm) ||
        bmcDaily.BMC_DAILY_ID.toString().includes(searchTerm)

      // Date range filter
      let matchesDateRange = true
      if (startDate && endDate) {
        const bmcDate = new Date(bmcDaily.INSERT_TIME)
        matchesDateRange = bmcDate >= startDate && bmcDate <= endDate
      } else if (startDate) {
        const bmcDate = new Date(bmcDaily.INSERT_TIME)
        matchesDateRange = bmcDate >= startDate
      } else if (endDate) {
        const bmcDate = new Date(bmcDaily.INSERT_TIME)
        matchesDateRange = bmcDate <= endDate
      }

      return matchesSearch && matchesDateRange
    })
  }, [bmcDailyData, searchTerm, startDate, endDate])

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
    saveAs(data, "bmc_daily_details" + fileExtension)

    toast.success("Data exported successfully!", {
      position: "top-right",
      autoClose: 3000,
    })
  }

  // Delete BMC Daily
  const deleteBMCDaily = async (id) => {
    try {
      const response =await bmcdailyRoutes.deleteBmcDaily(id)
      if(response?.success){
      setLoading(true)
      //  setTimeout(() => {
               // In a real app, you would fetch fresh data here
      setLoading(false)
      toast.success("BMC daily details  deleted successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
      transition: Bounce,
      })
    // }, 1000)
     
    } }catch (error) {
      if (error.response?.status == 404) {
        toast.error("BMC Daily record not found", { position: "top-right", autoClose: 3000 })
      } else if (error.response?.status == 500) {
        toast.error("Internal server error", { position: "top-right", autoClose: 3000 })
      } else {
        toast.error("Please try again later. Something error occurred.", {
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

  // Open update modal
  const openUpdateModal = (bmcDaily) => {
    setSelectedBMCDaily(bmcDaily)
    setFormData({
      bmcCode: bmcDaily.BMC_CODE,
      bmcName: bmcDaily.BMC_NAME,
      weight: bmcDaily.WEIGHT.toString(),
      quantity: bmcDaily.QUANTITY.toString(),
      loadingTemperature: bmcDaily.LOADING_TEMPERATURE.toString(),
      fat: bmcDaily.FAT.toString(),
      snf: bmcDaily.SNF.toString(),
      specificGravity: bmcDaily.SPECIFIC_GRAVITY.toString(),
      mbrt: bmcDaily.MBRT.toString(),
      litre: bmcDaily.LITRE.toString(),
    })
    setBmcDailyId(bmcDaily.BMC_DAILY_ID)
    setValidation({
      bmcCode: {
        valid: true,
        error: "",
        touched: true,
      },
      weight: {
        valid: true,
        error: "",
        touched: true,
      },
      quantity: {
        valid: true,
        error: "",
        touched: true,
      },
      loadingTemperature: {
        valid: true,
        error: "",
        touched: true,
      },
      fat: {
        valid: true,
        error: "",
        touched: true,
      },
      snf: {
        valid: true,
        error: "",
        touched: true,
      },
      specificGravity: {
        valid: true,
        error: "",
        touched: true,
      },
      mbrt: {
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
    setSelectedBMCDaily(null)
  }

  // Handle form input change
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

  // Handle update form submission
  const handleUpdateSubmit = async () => {
    if (isFormValid() && selectedBMCDaily) {
      try {
           setLoading(true); 
        // const response = await bmcDailyRoutes.updateBMCDailyApi(formData, bmcDailyId)
        const response = await bmcdailyRoutes.updateBmcDaily(formData, formData.bmcCode);

        // Simulating API call success
        if(response?.success){
        
        closeUpdateModal();
      

        // Simulate API delay
        setTimeout(() => {
          // Update the BMC Daily in the state
          setBmcDailyData(
            bmcDailyData.map((bmcDaily) =>
              bmcDaily.BMC_DAILY_ID === bmcDailyId
                ? {
                    ...bmcDaily,
                    BMC_CODE: formData.bmcCode,
                    BMC_NAME: formData.bmcName,
                    WEIGHT: Number.parseFloat(formData.weight),
                    QUANTITY: Number.parseInt(formData.quantity),
                    LOADING_TEMPERATURE: Number.parseFloat(formData.loadingTemperature),
                    FAT: Number.parseFloat(formData.fat),
                    SNF: Number.parseFloat(formData.snf),
                    SPECIFIC_GRAVITY: Number.parseFloat(formData.specificGravity),
                    MBRT: Number.parseFloat(formData.mbrt),
                    LITRE: Number.parseFloat(formData.litre),
                  } 
                : bmcDaily,
            ),
)

          setLoading(false)
          toast.success("BMC Daily record updated successfully!", {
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
      } } catch (error) {
        if (error.response?.status == 400) {
          toast.error("Invalid data provided.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
            transition: Bounce,
          })
        } else if (error.response?.status == 404) {
          toast.error("BMC Daily record not found", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
            transition: Bounce,
          })
        } else if (error.response?.status == 500) {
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
        } else {
          toast.error("Please try again later. Something error occurred.", {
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

  // Fetch BMC Daily data on component mount and when loading state changes
useEffect(() => {
  const token = localStorage.getItem("token");

  const GetDailyReport = async () => {
    try {
      const response = await bmcdailyRoutes.getBmcDailyApi();
      setBmcDailyData(response.data); 
      console.log("Daily data:", response.data.data);
    } catch (error) {
      toast.error("Unable to load BMC Daily details", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

  GetDailyReport(); 
}, []); 


    
    
  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <motion.div
            className="bmc-daily-details-container"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="bmc-daily-details-header" variants={itemVariants}>
              <div className="d-flex align-items-center">
                <BusinessCenterIcon className="bmc-daily-icon me-2" />
                <h2 className="mb-0">BMC Daily Details</h2>
              </div>
              <p className="text-muted mb-0">Manage and view all registered BMC daily records</p>
            </motion.div>

            <motion.div className="bmc-daily-details-actions" variants={itemVariants}>
              <div className="search-container">
                <TextField
                  placeholder="Search by BMC code, name or ID..."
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

            <motion.div className="bmc-daily-details-table-container" variants={itemVariants}>
              <div className="table-container">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Loading BMC Daily data...</p>
                  </div>
                ) : filteredData?.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No BMC Daily data available</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>ID</th> 
                          <th>BMC Code</th>
                          <th>BMC Name</th>
                          <th>Weight</th>
                          <th>Quantity</th>
                          <th>Loading Temp</th>
                          <th>Fat</th>
                          <th>SNF</th>
                          <th>Specific Gravity</th>
                          <th>MBRT</th>
                          <th>Litre</th>
                          <th>Insert Time</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems &&
                        
                          currentItems
                          .sort((a, b) => a.ID - b.ID)
                          .map((bmcDaily, index) => (
                            
                            <motion.tr
                              key={bmcDaily.BMC_DAILY_ID}
                              custom={index}
                              initial="hidden"
                              animate="visible"
                              whileHover="hover"
                              variants={tableRowVariants}
                            >
                              <td>{bmcDaily.ID}</td>
                              <td>{bmcDaily.BMC_CODE}</td>
                              <td>{bmcDaily.BMC_NAME}</td>
                              <td>{bmcDaily.WEIGHT} kg</td>
                              <td>{bmcDaily.QUANTITY}</td>
                              <td>{bmcDaily.LOADING_TEMPERATURE} °C</td>
                              <td>{bmcDaily.FAT}%</td>
                              <td>{bmcDaily.SNF}%</td>
                              <td>{bmcDaily.SPECIFIC_GRAVITY}</td>
                              <td>{bmcDaily.MBRT} hrs</td>
                              <td>{Number(bmcDaily.LITRE || 0).toFixed(2)} L</td>
                              <td>{new Date(bmcDaily.INSERT_TIME).toLocaleString()}</td>
                              <td>
                                <div className="row-actions">
                                  <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                    <Tooltip title="Edit BMC Daily record">
                                      <IconButton
                                        color="primary"
                                        size="small"
                                        onClick={() => openUpdateModal(bmcDaily)}
                                        className="edit-button"
                                      >
                                        <EditIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  </motion.div>
                                  <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                    <Tooltip title="Delete BMC Daily record">
                                      <IconButton
                                        color="error"
                                        size="small"
                                        onClick={() => deleteBMCDaily(bmcDaily.ID)}
                                      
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
                  </div>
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
            <BusinessCenterIcon className="me-2" />
            Update BMC Daily Record
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="update-form">
            <div className="row">
              <div className="col-md-6 mb-3">
                <TextField
                  label="BMC Code"
                  variant="outlined"
                  fullWidth
                  name="bmcCode"
                  value={formData.bmcCode}
                  onChange={handleChange}
                  error={validation.bmcCode.touched && !validation.bmcCode.valid}
                  helperText={validation.bmcCode.touched ? validation.bmcCode.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BusinessCenterIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
              <div className="col-md-6 mb-3">
                <TextField
                  label="BMC Name"
                  variant="outlined"
                  fullWidth
                  name="bmcName"
                  value={formData.bmcName}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BusinessCenterIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <TextField
                  label="Weight"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  error={validation.weight.touched && !validation.weight.valid}
                  helperText={validation.weight.touched ? validation.weight.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <ScaleIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
              <div className="col-md-6 mb-3">
                <TextField
                  label="Quantity"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  error={validation.quantity.touched && !validation.quantity.valid}
                  helperText={validation.quantity.touched ? validation.quantity.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Inventory2Icon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <TextField
                  label="Loading Temperature"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="loadingTemperature"
                  value={formData.loadingTemperature}
                  onChange={handleChange}
                  error={validation.loadingTemperature.touched && !validation.loadingTemperature.valid}
                  helperText={validation.loadingTemperature.touched ? validation.loadingTemperature.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <ThermostatIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
              <div className="col-md-6 mb-3">
                <TextField
                  label="Fat"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="fat"
                  value={formData.fat}
                  onChange={handleChange}
                  error={validation.fat.touched && !validation.fat.valid}
                  helperText={validation.fat.touched ? validation.fat.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <WaterDropIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <TextField
                  label="SNF"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="snf"
                  value={formData.snf}
                  onChange={handleChange}
                  error={validation.snf.touched && !validation.snf.valid}
                  helperText={validation.snf.touched ? validation.snf.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <ScienceIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
              <div className="col-md-6 mb-3">
                <TextField
                  label="Specific Gravity"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="specificGravity"
                  value={formData.specificGravity}
                  onChange={handleChange}
                  error={validation.specificGravity.touched && !validation.specificGravity.valid}
                  helperText={validation.specificGravity.touched ? validation.specificGravity.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SpeedIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <TextField
                  label="MBRT"
                  variant="outlined"
                  fullWidth
                  type="number"
                  name="mbrt"
                  value={formData.mbrt}
                  onChange={handleChange}
                  error={validation.mbrt.touched && !validation.mbrt.valid}
                  helperText={validation.mbrt.touched ? validation.mbrt.error : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccessTimeIcon />
                      </InputAdornment>
                    ),
                    className: "update-input",
                  }}
                />
              </div>
              <div className="col-md-6 mb-3">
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
                      className: "update-input calculated-field",
                    }}
                    helperText="Auto-calculated (Weight / Specific Gravity)"
                  />
                </Tooltip>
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
            disabled={!isFormValid()}
            className="update-button"
          >
            Update BMC Daily Record
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  )
}

export default BMCDailyDetails

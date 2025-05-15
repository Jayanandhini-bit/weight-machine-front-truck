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
import CodeIcon from "@mui/icons-material/Code"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline"
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline"
import FilterListIcon from "@mui/icons-material/FilterList"
import ClearIcon from "@mui/icons-material/Clear"
import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./BMCDetails.css"

const BMCDetails = ({ onLogout }) => {
  // State for BMC data
  const [bmcData, setBmcData] = useState([
    // Mock data for demonstration
    {
      BMC_ID: 1,
      BMC_CODE: "BMC001",
      BMC_NAME: "Central BMC",
      INSERT_TIME: "2023-05-15T10:30:00",
    },
    {
      BMC_ID: 2,
      BMC_CODE: "BMC002",
      BMC_NAME: "Northern BMC",
      INSERT_TIME: "2023-05-16T11:45:00",
    },
    {
      BMC_ID: 3,
      BMC_CODE: "BMC003",
      BMC_NAME: "Southern BMC",
      INSERT_TIME: "2023-05-17T09:15:00",
    },
    {
      BMC_ID: 4,
      BMC_CODE: "BMC004",
      BMC_NAME: "Eastern BMC",
      INSERT_TIME: "2023-05-18T14:20:00",
    },
    {
      BMC_ID: 5,
      BMC_CODE: "BMC005",
      BMC_NAME: "Western BMC",
      INSERT_TIME: "2023-05-19T16:10:00",
    },
  ])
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
  const [selectedBMC, setSelectedBMC] = useState(null)
  const [bmcId, setBmcId] = useState(null)
  const [formData, setFormData] = useState({
    BMCCode: "",
    BMCName: "",
  })

  // Validation state
  const [validation, setValidation] = useState({
    BMCCode: {
      valid: false,
      error: "",
      touched: false,
    },
    BMCName: {
      valid: false,
      error: "",
      touched: false,
    },
  })

  // Apply filters to data
  const filteredData = useMemo(() => {
    return bmcData?.filter((bmc) => {
      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        bmc.BMC_CODE.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bmc.BMC_NAME.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bmc.BMC_ID.toString().includes(searchTerm)

      // Date range filter
      let matchesDateRange = true
      if (startDate && endDate) {
        const bmcDate = new Date(bmc.INSERT_TIME)
        matchesDateRange = bmcDate >= startDate && bmcDate <= endDate
      } else if (startDate) {
        const bmcDate = new Date(bmc.INSERT_TIME)
        matchesDateRange = bmcDate >= startDate
      } else if (endDate) {
        const bmcDate = new Date(bmc.INSERT_TIME)
        matchesDateRange = bmcDate <= endDate
      }

      return matchesSearch && matchesDateRange
    })
  }, [bmcData, searchTerm, startDate, endDate])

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
    saveAs(data, "bmc_details" + fileExtension)

    toast.success("Data exported successfully!", {
      position: "top-right",
      autoClose: 3000,
    })
  }

  // Delete BMC
  const deleteBMC = async (id) => {
    try {
      // In a real app, you would call your API here
      // const response = await bmcRoutes.deleteBMCApi(id)

      // Simulating API call success
      setLoading(true)

      // Simulate API delay
      setTimeout(() => {
        // Remove the BMC from the state
        setBmcData(bmcData.filter((bmc) => bmc.BMC_ID !== id))

        setLoading(false)
        toast.success("BMC deleted successfully", {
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
    } catch (error) {
      if (error.response?.status == 404) {
        toast.error("BMC Not Found", { position: "top-right", autoClose: 3000 })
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
  const openUpdateModal = (bmc) => {
    setSelectedBMC(bmc)
    setFormData({
      BMCCode: bmc.BMC_CODE,
      BMCName: bmc.BMC_NAME,
    })
    setBmcId(bmc.BMC_ID)
    setValidation({
      BMCCode: {
        valid: true,
        error: "",
        touched: true,
      },
      BMCName: {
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
    setSelectedBMC(null)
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

    if (name === "BMCCode") {
      // Validate BMC code format (alphanumeric, min 3 chars)
      const bmcCodeRegex = /^[A-Za-z0-9]{3,}$/
      isValid = bmcCodeRegex.test(value)
      error = isValid ? "" : "BMC Code should be at least 3 alphanumeric characters"
    } else if (name === "BMCName") {
      // Validate BMC name (non-empty, min 3 chars)
      isValid = value.trim().length >= 3
      error = isValid ? "" : "BMC Name must be at least 3 characters long"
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
  const isFormValid = validation.BMCCode.valid && validation.BMCName.valid

  // Handle update form submission
  const handleUpdateSubmit = async () => {
    if (isFormValid && selectedBMC) {
      try {
        // In a real app, you would call your API here
        // const response = await bmcRoutes.updateBMCApi(formData, bmcId)

        // Simulating API call success
        closeUpdateModal()
        setLoading(true)

        // Simulate API delay
        setTimeout(() => {
          // Update the BMC in the state
          setBmcData(
            bmcData.map((bmc) =>
              bmc.BMC_ID === bmcId ? { ...bmc, BMC_CODE: formData.BMCCode, BMC_NAME: formData.BMCName } : bmc,
            ),
          )

          setLoading(false)
          toast.success("BMC updated successfully!", {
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
      } catch (error) {
        if (error.response?.status == 400) {
          toast.error("At least one of BMC Code or BMC Name is required.", {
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
          toast.error("BMC not found", {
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

  // Fetch BMC data on component mount and when loading state changes
  useEffect(() => {
    async function getBMCData() {
      try {
        // In a real app, you would call your API here
        // const response = await bmcRoutes.getBMCApi();
        // setBmcData(response.data)
        // Using mock data for demonstration
      } catch (error) {
        toast.error("Unable to load BMC details", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        })
      }
    }
    getBMCData()
  }, [loading])

  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <motion.div className="bmc-details-container" initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div className="bmc-details-header" variants={itemVariants}>
              <div className="d-flex align-items-center">
                <BusinessCenterIcon className="bmc-icon me-2" />
                <h2 className="mb-0">BMC Details</h2>
              </div>
              <p className="text-muted mb-0">Manage and view all registered BMCs</p>
            </motion.div>

            <motion.div className="bmc-details-actions" variants={itemVariants}>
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

            <motion.div className="bmc-details-table-container" variants={itemVariants}>
              <div className="table-container">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Loading BMC data...</p>
                  </div>
                ) : filteredData?.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No BMC data available</p>
                  </div>
                ) : (
                  <table className="table">
                    <thead>
                      <tr>
                        <th>BMC ID</th>
                        <th>BMC Code</th>
                        <th>BMC Name</th>
                        <th>Insert Time</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems &&
                        currentItems.map((bmc, index) => (
                          <motion.tr
                            key={bmc.BMC_ID}
                            custom={index}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            variants={tableRowVariants}
                          >
                            <td>{bmc.BMC_ID}</td>
                            <td>{bmc.BMC_CODE}</td>
                            <td>{bmc.BMC_NAME}</td>
                            <td>{new Date(bmc.INSERT_TIME).toLocaleString()}</td>
                            <td>
                              <div className="row-actions">
                                <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                  <Tooltip title="Edit BMC">
                                    <IconButton
                                      color="primary"
                                      size="small"
                                      onClick={() => openUpdateModal(bmc)}
                                      className="edit-button"
                                    >
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                </motion.div>
                                <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                  <Tooltip title="Delete BMC">
                                    <IconButton
                                      color="error"
                                      size="small"
                                      onClick={() => deleteBMC(bmc.BMC_ID)}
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
            <BusinessCenterIcon className="me-2" />
            Update BMC Details
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="update-form">
            <TextField
              label="BMC Code"
              variant="outlined"
              fullWidth
              name="BMCCode"
              value={formData.BMCCode}
              onChange={handleChange}
              error={validation.BMCCode.touched && !validation.BMCCode.valid}
              helperText={
                validation.BMCCode.touched ? validation.BMCCode.error : "Enter a unique BMC code (min 3 characters)"
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CodeIcon />
                  </InputAdornment>
                ),
                endAdornment: validation.BMCCode.touched && (
                  <InputAdornment position="end">
                    {validation.BMCCode.valid ? (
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
              label="BMC Name"
              variant="outlined"
              fullWidth
              name="BMCName"
              value={formData.BMCName}
              onChange={handleChange}
              error={validation.BMCName.touched && !validation.BMCName.valid}
              helperText={
                validation.BMCName.touched ? validation.BMCName.error : "Enter the full BMC name (min 3 characters)"
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BusinessCenterIcon />
                  </InputAdornment>
                ),
                endAdornment: validation.BMCName.touched && (
                  <InputAdornment position="end">
                    {validation.BMCName.valid ? (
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
            Update BMC
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  )
}

export default BMCDetails

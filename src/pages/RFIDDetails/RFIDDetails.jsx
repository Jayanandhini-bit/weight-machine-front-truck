"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  TextField,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material"
import { toast,Bounce, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

// Icons
import SearchIcon from "@mui/icons-material/Search"
import RefreshIcon from "@mui/icons-material/Refresh"
import FileDownloadIcon from "@mui/icons-material/FileDownload"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import NfcIcon from "@mui/icons-material/Nfc"
import FilterListIcon from "@mui/icons-material/FilterList"
import ClearIcon from "@mui/icons-material/Clear"
import BadgeIcon from "@mui/icons-material/Badge"

import Sidebar from "../../components/Sidebar/Sidebar"
import Header from "../../components/Header/Header"
import "./RFIDDetails.css"
import RFIDRoutes from "../../services/rfidApi"

const RFIDDetails = ({ onLogout }) => {
  // State for RFID data
  const [rfidData, setRfidData] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedRfidId, setSelectedRfidId] = useState(null)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Filter state
  const [searchTerm, setSearchTerm] = useState("")
  const [rfidIdFilter, setRfidIdFilter] = useState("")
  const [rollNoFilter, setRollNoFilter] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // Fetch RFID data on component mount and when filters change
  useEffect(() => {
    fetchRFIDData()
  }, [rfidIdFilter, rollNoFilter, startDate, endDate])

  // Fetch RFID data from API
  const fetchRFIDData = async () => {
    setLoading(true)
    try {
      // Prepare query parameters
      const params = new URLSearchParams()
      if (rfidIdFilter) params.append("RFID_ID", rfidIdFilter)
      if (rollNoFilter) params.append("ROLL_NO", rollNoFilter)

      // In a real implementation, you would also add date filters to the API call
      // For now, we'll filter dates on the client side

      const response = await RFIDRoutes.getRFIDData();

      if (response.success) {
        let filteredData = response.data

        // Client-side date filtering (in a real app, this would be done by the API)
        if (startDate || endDate) {
          filteredData = filteredData.filter((item) => {
            const itemDate = new Date(item.INSERT_TIME)

            if (startDate && endDate) {
              const start = new Date(startDate)
              const end = new Date(endDate)
              // Set end date to end of day
              end.setHours(23, 59, 59, 999)
              return itemDate >= start && itemDate <= end
            } else if (startDate) {
              const start = new Date(startDate)
              return itemDate >= start
            } else if (endDate) {
              const end = new Date(endDate)
              // Set end date to end of day
              end.setHours(23, 59, 59, 999)
              return itemDate <= end
            }

            return true
          })
        }

        setRfidData(filteredData)
      } else {
        toast.error("Failed to fetch RFID data",{position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,})
      }
    } catch (error) {
      console.error("Error fetching RFID data:", error)
      toast.error("Error fetching RFID data: " + (error.message || "Unknown error"))
    } finally {
      setLoading(false)
    }
  }

  // Delete RFID data
  const deleteRFID = async (rfidId) => {
    try {
      const response = await RFIDRoutes.deleteRFIDData(rfidId)

      if (response.success) {
        // Remove the deleted item from the state
        setRfidData((prevData) => prevData.filter((item) => item.RFID_ID !== rfidId))
        toast.success("RFID data deleted successfully")
      } else {
        toast.error("Failed to delete RFID data")
      }
    } catch (error) {
      console.error("Error deleting RFID data:", error)
      toast.error("Error deleting RFID data: " + (error.message || "Unknown error"))
    }
  }

  // Open delete confirmation dialog
  const openDeleteDialog = (rfidId) => {
    setSelectedRfidId(rfidId)
    setDeleteDialogOpen(true)
  }

  // Close delete confirmation dialog
  const closeDeleteDialog = () => {
    setDeleteDialogOpen(false)
    setSelectedRfidId(null)
  }

  // Confirm delete
  const confirmDelete = () => {
    if (selectedRfidId) {
      deleteRFID(selectedRfidId)
      closeDeleteDialog()
    }
  }

  // Apply text search filter
  const filteredBySearchData = useMemo(() => {
    if (!searchTerm) return rfidData

    return rfidData.filter(
      (item) =>
        item.RFID_ID.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.RFID.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.ROLL_NO.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.HOLDER_NAME.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [rfidData, searchTerm])

  // Get current items for pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredBySearchData.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredBySearchData.length / itemsPerPage)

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

  // Handle RFID ID filter change
  const handleRfidIdFilterChange = (e) => {
    setRfidIdFilter(e.target.value)
    setCurrentPage(1) // Reset to first page when filtering
  }

  // Handle Roll No filter change
  const handleRollNoFilterChange = (e) => {
    setRollNoFilter(e.target.value)
    setCurrentPage(1) // Reset to first page when filtering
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
    setRfidIdFilter("")
    setRollNoFilter("")
    setStartDate("")
    setEndDate("")
    setCurrentPage(1)
  }

  // Refresh data
  const refreshData = () => {
    clearFilters()
    fetchRFIDData()
  }

  // Export to CSV
  const exportToCSV = () => {
    // Create CSV content
    const headers = ["RFID_ID", "RFID", "ROLL_NO", "HOLDER_NAME", "INSERT_TIME"]
    const csvContent =
      headers.join(",") +
      "\n" +
      filteredBySearchData
        .map((item) => `${item.RFID_ID},${item.RFID},${item.ROLL_NO},"${item.HOLDER_NAME}","${item.INSERT_TIME}"`)
        .join("\n")

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", "rfid_details.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast.success("Data exported successfully!", {
      position: "top-right",
      autoClose: 3000,
    })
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

  const clearFilterButtonVariants = {
    hover: {
      scale: 1.02,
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

  // Mock data for development (remove in production)
  useEffect(() => {

    fetchRFIDData()
    setLoading(false)
  }, [])

  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <motion.div
            className="rfid-details-container"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="rfid-details-header" variants={itemVariants}>
              <div className="d-flex align-items-center">
                <NfcIcon className="rfid-icon me-2" />
                <h2 className="mb-0">RFID Details</h2>
              </div>
              <p className="text-muted mb-0">Manage and view all registered RFID cards</p>
            </motion.div>

            <motion.div className="rfid-details-actions" variants={itemVariants}>
              <div className="search-container">
                <TextField
                  placeholder="Search by RFID, Roll No, or Holder Name..."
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
                  <div className="advanced-filters">
                    <div className="filter-row d-none">
                      <div className="filter-input-container">
                        <label htmlFor="rfid-id-filter">RFID ID</label>
                        <TextField
                          id="rfid-id-filter"
                          variant="outlined"
                          size="small"
                          value={rfidIdFilter}
                          onChange={handleRfidIdFilterChange}
                          placeholder="Filter by RFID ID"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <NfcIcon fontSize="small" />
                              </InputAdornment>
                            ),
                          }}
                          className="filter-input"
                        />
                      </div>
                      <div className="filter-input-container">
                        <label htmlFor="roll-no-filter">Roll Number</label>
                        <TextField
                          id="roll-no-filter"
                          variant="outlined"
                          size="small"
                          value={rollNoFilter}
                          onChange={handleRollNoFilterChange}
                          placeholder="Filter by Roll Number"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <BadgeIcon fontSize="small" />
                              </InputAdornment>
                            ),
                          }}
                          className="filter-input"
                        />
                      </div>
                    </div>

                    <div className="filter-row">
                      <div className="filter-input-container">
                        <label htmlFor="start-date">From Date</label>
                        <input
                          id="start-date"
                          type="date"
                          className="form-control date-input"
                          value={startDate}
                          onChange={handleStartDateChange}
                        />
                      </div>
                      <div className="filter-input-container">
                        <label htmlFor="end-date">To Date</label>
                        <input
                          id="end-date"
                          type="date"
                          className="form-control date-input"
                          value={endDate}
                          onChange={handleEndDateChange}
                        />
                      </div>
                    </div>

                    <motion.div variants={clearFilterButtonVariants} whileHover="hover" whileTap="tap" className="clearFilterRFID-button-div">
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={clearFilters}
                        startIcon={<ClearIcon />}
                        className="clearFilterRFID-button"
                      >
                        Clear Filters
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div className="rfid-details-table-container" variants={itemVariants}>
              <div className="table-container">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Loading RFID data...</p>
                  </div>
                ) : filteredBySearchData.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No RFID data available</p>
                  </div>
                ) : (
                  <table className="table">
                    <thead>
                      <tr>
                        <th>RFID ID</th>
                        <th>RFID</th>
                        <th>Roll No</th>
                        <th>Holder Name</th>
                        <th>Insert Time</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.map((item, index) => (
                        <motion.tr
                          key={item.RFID_ID}
                          custom={index}
                          initial="hidden"
                          animate="visible"
                          whileHover="hover"
                          variants={tableRowVariants}
                        >
                          <td>{item.RFID_ID}</td>
                          <td>{item.RFID}</td>
                          <td>{item.ROLL_NO}</td>
                          <td>{item.HOLDER_NAME}</td>
                          <td>{new Date(item.INSERT_TIME).toLocaleString()}</td>
                          <td>
                            <div className="row-actions">
                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <Tooltip title="Delete RFID">
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => openDeleteDialog(item.RFID_ID)}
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
              {filteredBySearchData.length > 0 && (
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
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredBySearchData.length)} of{" "}
                    {filteredBySearchData.length} entries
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

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={closeDeleteDialog}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">
          <div className="d-flex align-items-center">
            <DeleteOutlineIcon className="me-2 text-danger" />
            Confirm Deletion
          </div>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete this RFID record? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDeleteDialog} color="primary" variant="outlined">
            Cancel
          </Button>
          <Button onClick={confirmDelete} color="error" variant="contained" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  )
}

export default RFIDDetails

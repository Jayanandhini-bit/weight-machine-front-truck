"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button, IconButton, Tooltip } from "@mui/material"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"

// Icons
import RefreshIcon from "@mui/icons-material/Refresh"
import FileDownloadIcon from "@mui/icons-material/FileDownload"
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import ChevronRightIcon from "@mui/icons-material/ChevronRight"


import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import "./BMCDetailReport.css"
import bmcdailyRoutes from "../../services/bmcdailyreport"
import { Select, MenuItem } from "@mui/material"

const BMCDetailReport = ({ onLogout }) => {
  // State for BMC report data
  const [bmcReportData, setBmcReportData] = useState([])
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(50)

  // Mock data for demonstration
  // const mockData = [
  //   {
  //     CUSTOMER_ID: "CUST001",
  //     TRIP_ID: "TRIP001",
  //     TRUCK_NUMBER: "TN01AB1234",
  //     DRIVER_ROLLNO: "DRV001",
  //     DRIVER_NAME: "John Doe",
  //     RFID: "RFID001234",
  //     BMC_CODE: "BMC001",
  //     START_TIME: "2023-12-15T08:00:00",
  //     END_TIME: "2023-12-15T16:30:00",
  //     IS_ACTIVE: true,
  //     STATUS: "Completed",
  //     WEIGHT: 1500.5,
  //     DATE: "2023-12-15",
  //   },
  //   {
  //     CUSTOMER_ID: "CUST002",
  //     TRIP_ID: "TRIP002",
  //     TRUCK_NUMBER: "TN02CD5678",
  //     DRIVER_ROLLNO: "DRV002",
  //     DRIVER_NAME: "Jane Smith",
  //     RFID: "RFID005678",
  //     BMC_CODE: "BMC002",
  //     START_TIME: "2023-12-15T09:15:00",
  //     END_TIME: "2023-12-15T17:45:00",
  //     IS_ACTIVE: false,
  //     STATUS: "In Progress",
  //     WEIGHT: 1200.75,
  //     DATE: "2023-12-15",
  //   },
  //   {
  //     CUSTOMER_ID: "CUST003",
  //     TRIP_ID: "TRIP003",
  //     TRUCK_NUMBER: "TN03EF9012",
  //     DRIVER_ROLLNO: "DRV003",
  //     DRIVER_NAME: "Mike Johnson",
  //     RFID: "RFID009012",
  //     BMC_CODE: "BMC003",
  //     START_TIME: "2023-12-15T07:30:00",
  //     END_TIME: "2023-12-15T15:00:00",
  //     IS_ACTIVE: true,
  //     STATUS: "Completed",
  //     WEIGHT: 1800.25,
  //     DATE: "2023-12-15",
  //   },
  //   {
  //     CUSTOMER_ID: "CUST004",
  //     TRIP_ID: "TRIP004",
  //     TRUCK_NUMBER: "TN04GH3456",
  //     DRIVER_ROLLNO: "DRV004",
  //     DRIVER_NAME: "Sarah Wilson",
  //     RFID: "RFID003456",
  //     BMC_CODE: "BMC004",
  //     START_TIME: "2023-12-15T10:00:00",
  //     END_TIME: "2023-12-15T18:30:00",
  //     IS_ACTIVE: false,
  //     STATUS: "Pending",
  //     WEIGHT: 950.0,
  //     DATE: "2023-12-15",
  //   },
  //   {
  //     CUSTOMER_ID: "CUST005",
  //     TRIP_ID: "TRIP005",
  //     TRUCK_NUMBER: "TN05IJ7890",
  //     DRIVER_ROLLNO: "DRV005",
  //     DRIVER_NAME: "David Brown",
  //     RFID: "RFID007890",
  //     BMC_CODE: "BMC005",
  //     START_TIME: "2023-12-15T06:45:00",
  //     END_TIME: "2023-12-15T14:15:00",
  //     IS_ACTIVE: true,
  //     STATUS: "Completed",
  //     WEIGHT: 2100.5,
  //     DATE: "2023-12-15",
  //   },
  // ]

  // Pagination calculations
  const totalPages = Math.ceil(bmcReportData.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = bmcReportData.slice(indexOfFirstItem, indexOfLastItem)

  // Fetch BMC report data
  const fetchBMCReportData = async () => {
    setLoading(true)
    try {
      const response= await bmcdailyRoutes.getTripReportApi()
      
       if (response.success){
        setBmcReportData(response.data)
        toast.success("BMC report data loaded successfully!", {
        position: "top-right",
        autoClose: 3000,
      })

       }

    
    } catch (error) {
      console.error("Error fetching BMC report data:", error)
      toast.error("Failed to load BMC report data", {
        position: "top-right",
        autoClose: 3000,
      })
    } finally {
      setLoading(false)
    }
  }

  // Load data on component mount
  useEffect(() => {
    fetchBMCReportData()
  }, [])

  // Handle refresh
  const handleRefresh = () => {
    setCurrentPage(1)
    fetchBMCReportData()
  }

  const handleItemsPerPageChange = (event) => {
  setItemsPerPage(event.target.value)
  setCurrentPage(1) // reset to first page when changing items per page
}

  // Handle export to Excel
  const handleExport = () => {
    try {
      const fileType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8"
      const fileExtension = ".xlsx"

      // Prepare data for export
      const exportData = bmcReportData.map((item) => ({
        "Customer ID": item.CUSTOMER_ID,
        "Trip ID": item.TRIP_ID,
        "Truck Number": item.TRUCK_NUMBER,
        "Driver Roll No": item.DRIVER_ROLLNO,
        "Driver Name": item.DRIVER_NAME,
        RFID: item.RFID,
        "BMC Code": item.BMC_CODE,
        "Start Time": new Date(item.START_TIME).toLocaleString(),
        "End Time": new Date(item.END_TIME).toLocaleString(),
        "Is Active": item.IS_ACTIVE ? "Yes" : "No",
        Status: item.STATUS,
        "Weight (kg)": item.WEIGHT,
        Date: item.DATE,
      }))

      const ws = XLSX.utils.json_to_sheet(exportData)
      const wb = { Sheets: { "BMC Report": ws }, SheetNames: ["BMC Report"] }
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" })
      const data = new Blob([excelBuffer], { type: fileType })
      saveAs(data, `BMC_Detail_Report_${new Date().toISOString().split("T")[0]}${fileExtension}`)

      toast.success("BMC report exported successfully!", {
        position: "top-right",
        autoClose: 3000,
      })
    } catch (error) {
      console.error("Error exporting data:", error)
      toast.error("Failed to export data", {
        position: "top-right",
        autoClose: 3000,
      })
    }
  }

  // Handle pagination
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }
  

  // Format date and time
  const formatDateTime = (dateTimeString) => {
    return new Date(dateTimeString).toLocaleString()
  }

  // Get status badge class
  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "badge bg-success"
      case "in progress":
        return "badge bg-warning"
      case "pending":
        return "badge bg-secondary"
      default:
        return "badge bg-primary"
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
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeInOut",
      },
    }),
    hover: {
      backgroundColor: "rgba(67, 97, 238, 0.05)",
      scale: 1.01,
      transition: {
        duration: 0.2,
      },
    },
  }

  const cardVariants = {
    hover: {
      scale: 1.02,
      boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
      transition: {
        type: "spring",
        stiffness: 300,
      },
    },
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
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
          <motion.div className="bmc-report-container" initial="hidden" animate="visible" variants={containerVariants}>
            {/* Page Header */}
            <motion.div className="row mb-4" variants={itemVariants}>
              <div className="col-12">
                <motion.div className="card shadow-sm border-0" variants={cardVariants} whileHover="hover">
                  <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <div className="d-flex align-items-center">
                        <BusinessCenterIcon className="me-3 text-primary" style={{ fontSize: "2rem" }} />
                        <div>
                          <h2 className="mb-1 text-primary fw-bold">BMC Detail Report</h2>
                          <p className="mb-0 text-muted">Comprehensive BMC trip and operational data</p>
                        </div>
                      </div>
                      <div className="d-flex gap-2 mt-3 mt-md-0">
                        <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                          <Tooltip title="Refresh Data">
                            <Button
                              variant="outlined"
                              startIcon={<RefreshIcon />}
                              onClick={handleRefresh}
                              disabled={loading}
                              className="btn-refresh"
                            >
                              {loading ? "Loading..." : "Refresh"}
                            </Button>
                          </Tooltip>
                        </motion.div>
                        <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                          <Tooltip title="Export to Excel">
                            <Button
                              variant="contained"
                              startIcon={<FileDownloadIcon />}
                              onClick={handleExport}
                              disabled={loading || bmcReportData.length === 0}
                              className="btn-export"
                            >
                              Export
                            </Button>
                          </Tooltip>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Data Table */}
            <motion.div className="row" variants={itemVariants}>
              <div className="col-12">
                <motion.div className="card shadow-sm border-0" variants={cardVariants} whileHover="hover">
                  <div className="card-body p-0">
                    {loading ? (
                      <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-3 text-muted">Loading BMC report data...</p>
                      </div>
                    ) : bmcReportData.length === 0 ? (
                      <div className="text-center py-5">
                        <BusinessCenterIcon className="text-muted mb-3" style={{ fontSize: "4rem" }} />
                        <h4 className="text-muted">No Data Found</h4>
                        <p className="text-muted">No BMC report data available at the moment.</p>
                      </div>
                    ) : (
                      <>
                        <div className="table-responsive">
                          <table className="table table-hover mb-0">
                            <thead className="table-light">
                              <tr>
                                <th scope="col" className="fw-bold text-primary">
                                  Customer ID
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Trip ID
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Truck Number
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Driver Roll No
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Driver Name
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  RFID
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  BMC Code
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Start Time
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  End Time
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Active
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Status
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Weight (kg)
                                </th>
                                <th scope="col" className="fw-bold text-primary">
                                  Date
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <AnimatePresence>
                                {currentItems.map((item, index) => (
                                  <motion.tr
                                    key={`${item.TRIP_ID}-${index}`}
                                    custom={index}
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    whileHover="hover"
                                    variants={tableRowVariants}
                                    className="table-row"
                                  >
                                    <td className="fw-medium">{item.CUSTOMER_ID}</td>
                                    <td className="fw-medium text-primary">{item.TRIP_ID}</td>
                                    <td className="fw-medium">{item.TRUCK_NUMBER}</td>
                                    <td>{item.DRIVER_ROLLNO}</td>
                                    <td>{item.DRIVER_NAME}</td>
                                    <td className="font-monospace">{item.RFID}</td>
                                    <td className="fw-medium text-success">{item.BMC_CODE}</td>
                                    <td className="text-muted">{formatDateTime(item.START_TIME)}</td>
                                    <td className="text-muted">{formatDateTime(item.END_TIME)}</td>
                                    <td>
                                      <span className={`badge ${item.IS_ACTIVE ? "bg-success" : "bg-secondary"}`}>
                                        {item.IS_ACTIVE ? "Yes" : "No"}
                                      </span>
                                    </td>
                                    <td>
                                      <span className={getStatusBadgeClass(item.STATUS)}>{item.STATUS}</span>
                                    </td>
                                    <td className="fw-medium">{item.WEIGHT.toFixed(2)}</td>
                                    <td>{item.DATE}</td>
                                  </motion.tr>
                                ))}
                              </AnimatePresence>
                            </tbody>
                          </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                          <div className="d-flex justify-content-between align-items-center p-3 border-top">
                            <div className="text-muted">
                              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, bmcReportData.length)} of{" "}
                              {bmcReportData.length} entries
                            </div>
                            <div className="d-flex align-items-center gap-2">
                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <IconButton
                                  onClick={handlePrevPage}
                                  disabled={currentPage === 1}
                                  className="pagination-btn"

                                >
                                  <ChevronLeftIcon />
                                </IconButton>
                              </motion.div>
                              {/* <span className="mx-3 text-muted">
                                Page {currentPage} of {totalPages}
                              </span> */}
                              <div className="d-flex align-items-center gap-3">
  <span className="text-muted">
    Page {currentPage} of {totalPages}
  </span>
  <Select 
    value={itemsPerPage} 
    onChange={handleItemsPerPageChange} 
    size="small"
  >
    <MenuItem value={5}>5</MenuItem>
    <MenuItem value={10}>10</MenuItem>
    <MenuItem value={20}>20</MenuItem>
    <MenuItem value={30}>30</MenuItem>
    <MenuItem value={50}>50</MenuItem>
  </Select>
</div>

                              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                                <IconButton
                                  onClick={handleNextPage}
                                  disabled={currentPage === totalPages}
                                  className="pagination-btn"
                                  
                                >
                                  <ChevronRightIcon />
                                </IconButton>
                              </motion.div>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default BMCDetailReport

"use client"

import { useEffect, useState } from "react"
import { IconButton } from "@mui/material"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft"
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight"
import { Button, CircularProgress } from "@mui/material"
import "./WeightDataTable.css"
import { toast, Bounce, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import axios from "axios"

const WeightDataTable = () => {
  const [weightData, setWeightData] = useState([])
  const [loading, setLoading] = useState(true)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const RunSerialReader = async () => {
      const token = localStorage.getItem("token")
      try {
        const response = await axios.post(
          "http://127.0.0.1:5001/start_serial_reader",
          {},
          {
            headers: {
              Authorization: token,
              "Content-Type": "application/json",
            },
          },
        )
      } catch (error) {
        const errorMessage = "Unable to start serial try again later."
        if (!toast.isActive("serial-error")) {
        toast.error(`${errorMessage}`, {
          toastId: "serial-error",
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        })}
      }
    }

    RunSerialReader()
    
  }, [])

  const ReadWeightData = async () => {
    setLoading(true)
    const token = localStorage.getItem("token")
    try {
      const response = await axios.get("http://127.0.0.1:5001/weights/datas", {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      })
      setWeightData(response.data.data)
      setTotalPages(Math.ceil(response.data.data.length / itemsPerPage))
      console.log(response.data.data)
    } catch (error) {
      const errorMessage = "Unable to load weight data."
      if(!toast.isActive("weight-error")){
      toast.error(`${errorMessage}`, {
        toastId :"weight-error",
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      })}
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
  
    ReadWeightData()
    // Set up polling interval
    const interval = setInterval(() => {
      ReadWeightData()
    }, 30000) // Poll every 30 seconds

    return () => clearInterval(interval)
  }, [itemsPerPage])

  const RefreshTableHandler =()=>{
    ReadWeightData()
    }

  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = weightData.slice(indexOfFirstItem, indexOfLastItem)

  // Change page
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
    setTotalPages(Math.ceil(weightData.length / Number(e.target.value)))
  }


  return (
    <div className="weight-data-table-card h-100">
      <ToastContainer />
      <div className="weight-data-header d-flex justify-content-between align-items-center mb-4">
        <h5 className="weight-data-title mb-0">Weight Data</h5>
        <div className="weight-data-header-col2 d-flex align-items-center justify-content-center">
        <Button
            type="submit"
            variant="contained"
            color="primary"
            // fullWidth
            size="large"
            disabled={loading}
            className="WightData-Table-btn mt-3"
            onClick={RefreshTableHandler}
          >
            {loading ? <CircularProgress size={24} /> : "Refresh"}
          </Button>
        <IconButton size="small">
          <MoreVertIcon fontSize="small" />
        </IconButton>
        </div>
      </div>

      <div className="weight-data-body">
        <div className="table-container">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2 text-muted">Loading weight data...</p>
            </div>
          ) : weightData.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No weight data available</p>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer ID</th>
                  <th>Weight Data</th>
                  <th>INSERT Time</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item) => (
                  <tr key={item.ID}>
                    <td>{item.ID}</td>
                    <td>{item.CUSTOMER_ID}</td>
                    <td>{item.WEIGHT}</td>
                    <td>{item.INSERT_TIME}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination controls */}
        {weightData.length > 0 && (
          <div className="pagination-container d-flex justify-content-between align-items-center mt-4">
            <div className="items-per-page d-flex align-items-center">
              <span className="me-2">Show:</span>
              <select
                className="form-select form-select-sm"
                value={itemsPerPage}
                onChange={handleItemsPerPageChange}
                style={{ width: "80px" }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>

            <div className="pagination-info text-muted">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, weightData.length)} of {weightData.length}{" "}
              entries
            </div>

            <div className="pagination-controls d-flex align-items-center">
              <button className="btn btn-sm btn-outline-primary me-2" onClick={prevPage} disabled={currentPage === 1}>
                <KeyboardArrowLeftIcon fontSize="small" />
              </button>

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
                    <button
                      key={pageNum}
                      className={`btn btn-sm ${currentPage === pageNum ? "btn-primary" : "btn-outline-primary"} mx-1`}
                      onClick={() => paginate(pageNum)}
                    >
                      {pageNum}
                    </button>
                  )
                })}
              </div>

              <button
                className="btn btn-sm btn-outline-primary ms-2"
                onClick={nextPage}
                disabled={currentPage === totalPages}
              >
                <KeyboardArrowRightIcon fontSize="small" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default WeightDataTable


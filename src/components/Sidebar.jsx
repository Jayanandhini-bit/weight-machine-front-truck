"use client"
import { useDispatch } from "react-redux"
import { Link, useLocation } from "react-router-dom"
import { logout } from "../redux/slices/authSlice"
import { Dashboard, Logout } from "@mui/icons-material"


const Sidebar = ({ toggleSidebar, isSidebarOpen }) => {
  const location = useLocation()
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className={`sidebar ${isSidebarOpen ? "" : "sidebar-collapsed"}`}>
      <div className="sidebar-header">
        <img src="/placeholder.svg?height=30&width=30" alt="Spike Admin" />
        {isSidebarOpen && <h3>Spike Admin</h3>}
      </div>
      <div className="sidebar-menu">
        <Link to="/dashboard" className={`sidebar-menu-item ${location.pathname === "/dashboard" ? "active" : ""}`}>
          <Dashboard fontSize="small" />
          {isSidebarOpen && <span>Dashboard</span>}
        </Link>
        <div className="sidebar-menu-item" onClick={handleLogout}>
          <Logout fontSize="small" />
          {isSidebarOpen && <span>Log Out</span>}
        </div>
      </div>
    </div>
  )
}

export default Sidebar


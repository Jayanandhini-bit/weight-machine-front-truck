"use client"

// Import necessary components for dropdown functionality
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import Hamburger from "hamburger-react"
import { Avatar } from "@mui/material"
import { motion, AnimatePresence } from "framer-motion" // Import framer-motion
import DashboardIcon from "@mui/icons-material/Dashboard"
import LogoutIcon from "@mui/icons-material/Logout"
import LocalShippingIcon from "@mui/icons-material/LocalShipping"
import ViewListIcon from "@mui/icons-material/ViewList"
import PersonIcon from "@mui/icons-material/Person"
import PeopleIcon from "@mui/icons-material/People"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown" // For dropdown indicator
import AppRegistrationIcon from "@mui/icons-material/AppRegistration" // For Registration parent menu
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter" // For BMC menu items
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted" // For Details parent menu
import NfcIcon from "@mui/icons-material/Nfc" // For RFID menu item
import LocationOnIcon from "@mui/icons-material/LocationOn" // For Driver Location Test
import "./Sidebar.css"
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth"
import AssessmentIcon from "@mui/icons-material/Assessment" // This will be your ReportIcon
import ExpandMoreIcon from "@mui/icons-material/ExpandMore" // This can be used as ArrowDownIcon
import logo from "/assets/Logo/logo.webp"




const Sidebar = ({ onLogout }) => {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(window.innerWidth > 991.98)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 991.98)

  // State to track which dropdown menus are open
  const [openMenus, setOpenMenus] = useState({
    registration: false,
    details: false,
    test:false,
    reports: false
  })

  // Check if the current location is within a specific section
  const isInSection = (paths) => {
    return paths.some((path) => location.pathname.includes(path))
  }
  const isActiveParent = (path) => {
  return location.pathname.startsWith(path);
}

  // Set initial open state based on current location
  useEffect(() => {
    setOpenMenus({
      registration: isInSection(["/truck-registration", "/driver-registration","/rfid-registration","/bmc-registration","/registration/bmc-daily"]),
      details: isInSection(["/truck-details", "/driver-details","/rfid-details","/bmc-details","/details/bmc-daily"]),
      reports: isInSection(["/reports/bmc-detail"]), 
      test:isInSection(["/test-rfid","/test/driver-location"])
    })
  }, [location.pathname]) // Add location.pathname as a dependency


  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 991.98
      setIsMobile(mobile)
      if (!mobile && !isOpen) {
        setIsOpen(true)
      } else if (mobile && isOpen) {
        setIsOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isOpen])

  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  const closeSidebarOnMobile = () => {
    if (isMobile) {
      setIsOpen(false)
    }
  }

  // Toggle dropdown menu
  const toggleDropdown = (menu) => {
    console.log("Toggling menu:", menu)
    setOpenMenus((prev) => {
      // Log the previous state
      console.log("Previous state:", prev)

      // Create a new object with all menus closed
      const newState = {
        registration: false,
        details: false,
        test:false
      }

      // Toggle only the clicked menu
      newState[menu] = !prev[menu]

      // Log the new state
      console.log("New state:", newState)

      return newState
    })
  }

  // Animation variants for dropdown
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  }

  // Animation variants for dropdown icon
  const arrowVariants = {
    closed: { rotate: 0 },
    open: { rotate: 180 },
  }

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Hamburger menu for mobile */}
      <div className="hamburger-wrapper d-lg-none">
        <Hamburger toggled={isOpen} toggle={toggleSidebar} size={20} color="#4361ee" rounded />
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header d-flex align-items-center justify-content-between">
          <div className="logo-container d-flex align-items-center">
            <img src={logo} alt="Logo" className="logo" />
            <h3 className="mb-0 text-center">TRUCK WEIGH SYSTEMS INDIA PVT. LTD.</h3>
          </div>
        </div>

        <div className="sidebar-user d-flex align-items-center p-3 mb-4">
          <Avatar src="/placeholder.svg?height=50&width=50" alt="User" className="user-avatar me-3" />
          <div className="user-info">
            <h6 className="mb-0 text-center">ACUTUZ</h6>
            <p className="mb-0 text-muted small">Administrator</p>
          </div>
        </div>

        <div className="sidebar-menu">
          <h6 className="menu-category text-uppercase fw-bold text-muted small mb-3 ps-3">MAIN</h6>
          <ul className="menu-items list-unstyled">
            <li className="mb-2">
              <Link
                to="/dashboard"
                className={`d-flex align-items-center py-2 px-3 rounded text-decoration-none ${location.pathname === "/dashboard" ? "active" : ""}`}
                onClick={closeSidebarOnMobile}
              >
                <DashboardIcon className="me-2" />
                <span>Dashboard</span>
              </Link>
            </li>
          </ul>

          {/* Registration Parent Menu */}
          <h6 className="menu-category text-uppercase fw-bold text-muted small mb-3 mt-4 ps-3">MANAGEMENT</h6>
          <ul className="menu-items list-unstyled">
            <li className="mb-2">
              <div
                className={`dropdown-parent d-flex align-items-center justify-content-between py-2 px-3 rounded ${
                  isInSection(["/truck-registration", "/driver-registration", "/rfid-registration","/bmc-registration"]) ? "active" : ""
                }`}
                onClick={() => toggleDropdown("registration")}
              >
                <div className="d-flex align-items-center">
                  <AppRegistrationIcon className="me-2" />
                  <span>Registration</span>
                </div>
                <motion.div
                  animate={openMenus.registration ? "open" : "closed"}
                  variants={arrowVariants}
                  transition={{ duration: 0.2 }}
                >
                  <KeyboardArrowDownIcon />
                </motion.div>
              </div>

              <AnimatePresence mode="wait">
                {openMenus.registration && (
                  <motion.div
                    key="registration-dropdown"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={dropdownVariants}
                    className="dropdown-menus"
                  >
                    <ul className="submenu list-unstyled ps-4 mt-1">
                      <li className="mb-1">
                        <Link
                          to="/truck-registration"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/truck-registration" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <LocalShippingIcon className="me-2" />
                          <span>Truck Registration</span>
                        </Link>
                      </li>
                      <li className="mb-1">
                        <Link
                          to="/driver-registration"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/driver-registration" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <PersonIcon className="me-2" />
                          <span>Driver Registration</span>
                        </Link>
                      </li>
                      {/* New RFID Registration menu item */}
                       <li className="mb-1">
                        <Link
                          to="/rfid-registration"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/rfid-registration" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <NfcIcon className="me-2" />
                          <span>RFID Registration</span>
                        </Link>
                      </li>
                       <li className="mb-1">
                        <Link
                          to="/bmc-registration"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/bmc-registration" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <NfcIcon className="me-2" />
                          <span>BMC Registration</span>
                        </Link>
                      </li>
                      
                      
                      <li className="mb-1">
                           <Link
                            to="/registration/bmc-daily"
                            className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                             location.pathname === "/registration/bmc-daily" ? "active" : ""
                            }`}
                            onClick={closeSidebarOnMobile}
                           >
                        
                  <CalendarMonthIcon fontSize="small" />
                      <span>BMC Daily-Report</span>
                </Link>

                      </li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Details Parent Menu */}
            <li className="mb-2">
              <div
                className={`dropdown-parent d-flex align-items-center justify-content-between py-2 px-3 rounded ${
                  isInSection(["/truck-details", "/driver-details", "/rfid-details", "/bmc-details","/details/bmc-daily"]) ? "active" : ""
                }`}
                onClick={() => toggleDropdown("details")}
              >
                <div className="d-flex align-items-center">
                  <FormatListBulletedIcon className="me-2" />
                  <span>Details</span>
                </div>
                <motion.div
                  animate={openMenus.details ? "open" : "closed"}
                  variants={arrowVariants}
                  transition={{ duration: 0.2 }}
                >
                  <KeyboardArrowDownIcon />
                </motion.div>
              </div>

              <AnimatePresence mode="wait">
                {openMenus.details && (
                  <motion.div
                    key="details-dropdown"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={dropdownVariants}
                    className="dropdown-menus"
                  >
                    <ul className="submenu list-unstyled ps-4 mt-1">
                      <li className="mb-1">
                        <Link
                          to="/truck-details"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/truck-details" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <ViewListIcon className="me-2" />
                          <span>Truck Details</span>
                        </Link>
                      </li>
                      <li className="mb-1">
                        <Link
                          to="/driver-details"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/driver-details" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <PeopleIcon className="me-2" />
                          <span>Driver Details</span>
                        </Link>
                      </li>
                        {/* RFID Details menu item */}
                        <li className="mb-1">
                        <Link
                          to="/rfid-details"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/rfid-details" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <NfcIcon className="me-2" />
                          <span>RFID Details</span>
                        </Link>
                      </li>
                      {/* BMC Details menu item */}
                        <li className="mb-1">
                        <Link
                          to="/bmc-details"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/bmc-details" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <BusinessCenterIcon className="me-2" />
                          <span>BMC Details</span>
                        </Link>
                      </li>
                         {/* BMC Daily Details menu item */}
                          <li className="mb-1">
                            <Link
                              to="/details/bmc-daily"
                              className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                                location.pathname === "/details/bmc-daily" ? "active" : ""
                              }`}
                              onClick={closeSidebarOnMobile}
                            >
                              <CalendarMonthIcon fontSize="small" className="me-2" />
                              <span>BMC Daily-Report</span>
                     </Link> 
                       </li> 
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
             {/* Reports Dropdown */}
             
         
     {/* <div className="sidebar-dropdown">
      <div
         className={`sidebar-menu-item ${isActiveParent("/reports") ? "active" : ""}`}
        onClick={() => toggleDropdown("reports")}
      >
       <AssessmentIcon />
        {isOpen && openMenus.reports && (
          <>
            <span>Reports</span>
            <motion.div
              animate={{ rotate: dropdownStates.reports ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="ms-auto"
            >
             <ExpandMoreIcon />
            </motion.div>
          </>
        )}
      </div>

      <AnimatePresence mode="wait">
        {isSidebarOpen && dropdownStates.reports && (
          <motion.div
            key="reports-dropdown"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={dropdownVariants}
            className="sidebar-submenu"
            style={{ position: "relative", zIndex: 10 }}
          >
            <Link
              to="/reports/bmc-detail"
              className={`sidebar-submenu-item ${isActive("/reports/bmc-detail") ? "active" : ""}`}
            >
              <BMCIcon fontSize="small" />
              <span>BMC Detail Report</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
        </div> */}

  <h6 className="menu-category text-uppercase fw-bold text-muted small mb-3 mt-4 ps-3">REPORTS</h6>
          <ul className="menu-items list-unstyled">
            <li className="mb-2">
              <div
                className={`dropdown-parent d-flex align-items-center justify-content-between py-2 px-3 rounded ${openMenus.reports ? "active" : ""}`}
                onClick={() => toggleDropdown("reports")}
              >
                <div className="d-flex align-items-center">
                  <AssessmentIcon className="me-2" />
                  <span>Reports</span>
                </div>
                <motion.div
                  animate={openMenus.reports ? "open" : "closed"}
                  variants={arrowVariants}
                  transition={{ duration: 0.2 }}
                >
                  <KeyboardArrowDownIcon />
                </motion.div>
              </div>

              <AnimatePresence mode="wait">
                {openMenus.reports && (
                  <motion.div
                    key="reports-dropdown"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={dropdownVariants}
                    className="dropdown-menus"
                  >
                    <ul className="submenu list-unstyled ps-4 mt-1">
                      <li className="mb-1">
                        <Link
                          to="/dashboard/reports/bmc-detail"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/dashboard/reports/bmc-detail" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <BusinessCenterIcon className="me-2" />
                          <span>BMC Detail Report</span>
                        </Link>
                      </li>
                      {/* You can add more report links here later */}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          </ul>








              {/* Test Parent Menu */}
              <li className="mb-2">
              <div
                className={`dropdown-parent d-flex align-items-center justify-content-between py-2 px-3 rounded ${
                  isInSection(["/test-rfid", "/test/driver-location"]) ? "active" : ""
                }`}
                onClick={() => toggleDropdown("test")}
              >
                <div className="d-flex align-items-center">
                  <FormatListBulletedIcon className="me-2" />
                  <span>Test</span>
                </div>
                <motion.div
                  animate={openMenus.test ? "open" : "closed"}
                  variants={arrowVariants}
                  transition={{ duration: 0.2 }}
                >
                  <KeyboardArrowDownIcon />
                </motion.div>
              </div>

              <AnimatePresence mode="wait">
                {openMenus.test && (
                  <motion.div
                    key="details-dropdown"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={dropdownVariants}
                    className="dropdown-menus"
                  >
                    <ul className="submenu list-unstyled ps-4 mt-1">
                      <li className="mb-1">
                        <Link
                          to="/test-rfid"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/test-rfid" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                          <NfcIcon className="me-2" />
                          <span>Test RFID</span>
                        </Link>
                      </li>
                      <li className="mb-1">
                        <Link
                          to="/test/driver-location"
                          className={`submenu-item d-flex align-items-center py-2 px-3 rounded text-decoration-none ${
                            location.pathname === "/test/driver-location" ? "active" : ""
                          }`}
                          onClick={closeSidebarOnMobile}
                        >
                        <LocationOnIcon className="me-2" />
                          <span>Test Driver Location</span>
                        </Link>
                      </li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          </ul>

          <h6 className="menu-category text-uppercase fw-bold text-muted small mb-3 mt-4 ps-3">ACCOUNT</h6>
          <ul className="menu-items list-unstyled">
            <li className="mb-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  onLogout()
                }}
                className="d-flex align-items-center py-2 px-3 rounded text-decoration-none logout-link"
              >
                <LogoutIcon className="me-2" />
                <span>Log Out</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Sidebar

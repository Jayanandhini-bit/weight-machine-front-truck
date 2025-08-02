"use client"

import { useEffect, useState } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import TruckRegistration from "./pages/TruckRegistration/TruckRegistration"
import TruckDetails from "./pages/TruckDetails/TruckDetails"
import theme from "./theme"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Register from "./pages/Register"
import "./App.css"
import DriverRegistration from "./pages/DriverRegistration/DriverRegistration"
import DriverDetails from "./pages/DriverDetails/DriverDetails."
import RFIDRegistration from "./pages/RFIDRegistration/RFIDRegistration"
import RFIDSuccess from "./pages/RFIDSuccess/RFIDSuccess"
import RFIDDetails from "./pages/RFIDDetails/RFIDDetails"
import RFIDTest from "./pages/RFIDTest/RFIDTest"
import DriverLocationViewer from "./pages/DriverLocationViewer/DriverLocationViewer"
import DriverLocationTest from "./pages/DriverLocationTest/DriverLocationTest"
import ElectronInfo from "./components/ElectronInfo/ElectronInfo"
import BMCRegistration from "./pages/BMCRegistration/BMCRegistration"
import BMCDetails from "./pages/BMCDetails/BMCDetails"
import BMCDailyRegistration from "./pages/BMCDailyRegistration/BMCDailyRegistration"
import BMCDailyDetails from "./pages/BMCDailyDetails/BMCDailyDetails"
import BMCDetailReport from "./pages/BMCDailyReport/BMCDetailReport"


function App() {
  // Simple auth state (would be replaced with Redux later)
  const [isAuthenticated,setIsAuthenticated] = useState(false)


const dashboardNavigateHandler =()=>{
    const AuthSuccess = localStorage.getItem("isAuthenticated")
    setIsAuthenticated(AuthSuccess)
  }

  useEffect(()=>{
    dashboardNavigateHandler()
    console.log(isAuthenticated)
  },[])

  console.log("App.jsx Is Authenticate : ", isAuthenticated)
  const login = () => {
    localStorage.setItem("isAuthenticated", "true")
    // setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem("isAuthenticated")
    // setIsAuthenticated(false)
    setIsAuthenticated(null)
  }

  // Protected route component
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated){
      return <Navigate to="/login" replace />
    }
    return children
    
  
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={login} isAuthenticated={isAuthenticated} dashboardNavigateHandler={dashboardNavigateHandler}/>} />
          <Route path="/register" element={<Register onRegister={login} isAuthenticated={isAuthenticated} />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard onLogout={logout} setIsAuthenticated={setIsAuthenticated}/>
              </ProtectedRoute>
            }
          />


          <Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard onLogout={logout} setIsAuthenticated={setIsAuthenticated}/>
  </ProtectedRoute>
} />

<Route
  path="/dashboard/reports/bmc-detail"
  element={
    <ProtectedRoute>
      <BMCDetailReport onLogout={logout} />
    </ProtectedRoute>
  }
/>




          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/truck-registration"
            element={
              <ProtectedRoute>
                <TruckRegistration onLogout={logout} />
              </ProtectedRoute>
            }
          />
           <Route
            path="/driver-registration"
            element={
              <ProtectedRoute>
                <DriverRegistration onLogout={logout} />
              </ProtectedRoute>
            }
          />
             <Route
            path="/rfid-registration"
            element={
              <ProtectedRoute>
                <RFIDRegistration onLogout={logout} />
              </ProtectedRoute>
            }
            />
              <Route
            path="/bmc-registration"
            element={
              <ProtectedRoute>
                <BMCRegistration onLogout={logout} />
              </ProtectedRoute>
            }
            />
            <Route
            path="/registration/bmc-daily"
            element={
              <ProtectedRoute>
                <BMCDailyRegistration onLogout={logout} />
              </ProtectedRoute>
            }
            />
        

            <Route
            path="/details/bmc-daily"
            element={
              <ProtectedRoute>
                <BMCDailyDetails onLogout={logout} />
              </ProtectedRoute>
            }
            />
            
           <Route
            path="/truck-details"
            element={
              <ProtectedRoute>
                <TruckDetails onLogout={logout} />
              </ProtectedRoute>
            }
          />
            <Route
            path="/driver-details"
            element={
              <ProtectedRoute>
                <DriverDetails onLogout={logout} />
              </ProtectedRoute>
            }
          />
            <Route
            path="/rfid-details"
            element={
              <ProtectedRoute>
                <RFIDDetails onLogout={logout} />
              </ProtectedRoute>
            }
          />
           <Route
            path="/bmc-details"
            element={
              <ProtectedRoute>
                <BMCDetails onLogout={logout} />
              </ProtectedRoute>
            }
          />
          
            {/* <Route
           path="reports/bmc-detail" 
           
            element={
              <ProtectedRoute>
                 <BMCDetailReport onLogout={logout} />
              </ProtectedRoute>
            }
          />  */}

          <Route
            path="/test-rfid"
            element={
              <ProtectedRoute>
                <RFIDTest onLogout={logout} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/test/driver-location"
            element={
              <ProtectedRoute>
                <DriverLocationTest onLogout={logout} />
              </ProtectedRoute>
            }
          />
           <Route
            path="/test/driver-location/:driver_id"
            element={
              <ProtectedRoute>
                <DriverLocationViewer onLogout={logout} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rfid-success"
            element={
              <ProtectedRoute>
                <RFIDSuccess onLogout={logout} />
              </ProtectedRoute>
            }
          />
          {/*Debug route for Electron info */}
        <Route
        path="/debug/electron"
        element={
          // <ProtectedRoute>
            <ElectronInfo />
          // </ProtectedRoute>
        }
      />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App


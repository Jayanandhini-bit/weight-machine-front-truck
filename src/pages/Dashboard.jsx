
import { Bar, Doughnut, Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"
import PeopleAltIcon from "@mui/icons-material/PeopleAlt"
import TrendingUpIcon from "@mui/icons-material/TrendingUp"

import Sidebar from "../components/Sidebar/Sidebar"
import Header from "../components/Header/Header"
import StatCard from "../components/StatCard/StatCard"
import ChartCard from "../components/ChartCard/ChartCard"
import WeightDataTable from "../components/WeightDataTable/WeightDataTable"
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ScaleIcon from '@mui/icons-material/Scale';
import SpeedIcon from '@mui/icons-material/Speed';
import "./Dashboard.css"
import { useState,useEffect } from "react"
import truckRoutes from "../services/truckApi"
import bmcRoutes from "../services/bmcApi"
import driverRoutes from "../services/driverApi"
import bmcdailyRoutes from "../services/bmcdailyreport"

import { Link } from "react-router-dom";
import { Card, CardContent, Typography, Button } from "@mui/material";
import { toast, Bounce } from 'react-toastify';
// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend)

const Dashboard = ({ onLogout  }) => {
  // Chart data

  const [totalTrucks, setTotalTrucks] = useState(0)
  // (You can still keep truckData if you need the full list elsewhere)
  const [truckData, setTruckData] = useState([])
  const [loading, setLoading] = useState(false)
  
  const [bmcData, setBmcData] = useState([]);
  const [bmcCount, setBmcCount] = useState(0);

  const [driverData, setDriverData] = useState([]);
  const [driverCount, setDriverCount] = useState(0);

  const [bmcDailydetails, setBmcDailydetails] = useState([]);
  const [bmcDailyCount, setBmcDailyCount] = useState(0);

  const [bmcTrip, setBmcTrip] = useState([]);
 const [bmcTripCount, setBmcTripCount] = useState(0);


  useEffect(() => {
    async function GetTruckData() {
      setLoading(true)
      try {
        const response = await truckRoutes.getTruckApi()
        // if your response shape is { message: ..., data: [...] }, do:
        const trucks = response.data.data || response.data
       
        setTruckData(trucks)           
        setTotalTrucks(trucks.length)  

        // 2) extract just the count
        setTotalTrucks(trucks.length)
      } catch (error) {
        toast.error("Unable to load vehicle details", {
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
      } finally {
        setLoading(false)
      }
    }
    GetTruckData()
  }, [loading])

useEffect(() => {
  const getBMCData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");  // get token here

      // Assuming your bmcRoutes.getBMCApi accepts headers or you can do a fetch/axios call directly
      const response = await bmcRoutes.getBMCApi({
        headers: {
          Authorization: `Bearer ${token}`,  // pass token as Bearer token in header
        }
      });

      const data = response.data;
      setBmcData(data);
      setBmcCount(data.length);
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
      });
    } finally {
      setLoading(false);
    }
  };

  getBMCData();
}, []);

useEffect(() => {
  const getDriverDetails = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      // Pass token in headers if your API requires it
      const response = await driverRoutes.getDriverApi({
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = response.data;
      setDriverData(data);
      setDriverCount(Array.isArray(data) ? data.length : 0);  // set count like BMC
    } catch (error) {
      toast.error("Unable to load driver details", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    } finally {
      setLoading(false);
    }
  };

  getDriverDetails();
}, [loading]);

 useEffect(() => {
    const getDailyReport = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const response = await bmcdailyRoutes.getBmcDailyApi({
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = response.data;
        setBmcDailydetails(data);
        setBmcDailyCount(Array.isArray(data) ? data.length : 0);

      } catch (error) {
        toast.error("Unable to load driver details", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
      } finally {
        setLoading(false);
      }
    };

    getDailyReport();
  }, []);



  useEffect(() => {
    async function GetTripData() {
      setLoading(true);
      try {
        const response = await bmcdailyRoutes.getBmcdailyTripApi()
        const trips = response.data.data || response.data;

       setBmcTripCount(trips.length);

        const statusCount = trips.reduce((acc, trip) => {
          const status = trip.STATUS || "Unknown";
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        }, {});



      setTrafficData({
        labels: Object.keys(statusCount),
        datasets: [
          {
            label: "Trip Status",
            data: Object.values(statusCount),
            backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56", "#8E44AD"],
          },
        ],
      })
    } catch (error) {
      toast.error("Unable to load vehicle details", {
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
    } finally {
      setLoading(false)
    }
  }

  GetTripData()
}, []) // only once on mount




  const profitData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Income",
        data: [9, 4, 2, 5, 3, 0, 0],
        backgroundColor: "#4361ee",
        borderColor: "#4361ee",
        borderWidth: 1,
        borderRadius: 5,
        maxBarThickness: 10,
      },
      {
        label: "Expenses",
        data: [6, 3, 7, 3, 0, 0, 0],
        backgroundColor: "#ff7a7a",
        borderColor: "#ff7a7a",
        borderWidth: 1,
        borderRadius: 5,
        maxBarThickness: 10,
      },
    ],
  }

  const trafficData = {
    labels: ["Organic", "Referral"],
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#4361ee", "#ff7a7a"],
        borderWidth: 0,
      },
    ],
  }

  const salesData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Sales",
        data: [30, 40, 35, 50, 45, 60, 55, 65, 75, 70, 80, 85],
        fill: false,
        borderColor: "#4361ee",
        tension: 0.4,
      },
    ],
  }

  // Chart options
  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: "circle",
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#111827",
        bodyColor: "#6b7280",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        padding: 10,
        boxPadding: 5,
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          borderDash: [2, 4],
          color: "#e5e7eb",
        },
        ticks: {
          stepSize: 3,
        },
      },
    },
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: "circle",
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#111827",
        bodyColor: "#6b7280",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        padding: 10,
        boxPadding: 5,
        usePointStyle: true,
      },
    },
  }

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#111827",
        bodyColor: "#6b7280",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        padding: 10,
        boxPadding: 5,
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          borderDash: [2, 4],
          color: "#e5e7eb",
        },
        ticks: {
          display: false,
        },
      },
    },
    elements: {
      point: {
        radius: 0,
      },
    },
  }



  return (
    <div className="app-container">
      <Sidebar onLogout={onLogout} />
      <div className="content-wrapper">
        <Header />
        <div className="container-fluid">
          <div className="row mb-4">
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <StatCard
                title="Total Trucks"
                value={totalTrucks} 
                icon={<LocalShippingIcon />}
                color="primary"
              />
            </div>

            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <StatCard
                title="BMC Details"
                value={bmcCount}
                icon={<ScaleIcon/>}
                color="success"
                percentage="5.2"
                trend="up"
              />
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
              <StatCard
                title="Driver Details"
                 value={driverCount}
                icon={<SpeedIcon />}
                color="warning"
                percentage="3.1"
                trend="down"
              />
            </div>
            <div className="col-lg-3 col-md-6">
              <StatCard
                title="BMCDaily Report"
                value={bmcDailyCount} 
                icon={<TrendingUpIcon />}
               
              />
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-lg-8 mb-4 mb-lg-0">
              <ChartCard title="Weight Data Chart" >
                <div style={{ height:"60vh" }}>
                  <Bar data={profitData} options={barOptions} />
                </div>
              </ChartCard>
            </div>
            <div className="col-lg-4">
              <div className="row">
                <div className="col-12 mb-4">
                  <ChartCard title="Trip Details">
                    <div className="text-center mb-3">
                      <h3>{bmcTripCount} Trips</h3>
                      <p className="text-success">
                       
                        <span className="text-secondary">last year</span>
                      </p>
                    </div>
                    <div style={{ height: "200px" }}>
                      <Doughnut data={trafficData} options={doughnutOptions} />
                    </div>
                  </ChartCard>
                </div>
                
                {/* <div className="col-12">
                  <ChartCard title="Sample">
                    <div className="mb-3">
                      <h3>$6,820</h3>
                      <p className="text-success">
                        <span>+9% </span>
                        <span className="text-secondary">last year</span>
                      </p>
                    </div>
                    
                    <div style={{ height: "100px" }}>
                      <Line data={salesData} options={lineOptions} />
                    </div>
                  </ChartCard>
                </div> */}
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <WeightDataTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard


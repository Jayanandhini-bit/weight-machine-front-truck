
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
import { useEffect } from "react"

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend)

const Dashboard = ({ onLogout  }) => {
  // Chart data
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
                value="10"
                icon={<LocalShippingIcon />}
                color="primary"
                percentage="12.5"
                trend="up"
              />
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <StatCard
                title="Average Weight"
                value="50 kg"
                icon={<ScaleIcon/>}
                color="success"
                percentage="5.2"
                trend="up"
              />
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
              <StatCard
                title="Efficiency Rate"
                value="12%"
                icon={<SpeedIcon />}
                color="warning"
                percentage="3.1"
                trend="down"
              />
            </div>
            <div className="col-lg-3 col-md-6">
              <StatCard
                title="Sample"
                value="00000"
                icon={<TrendingUpIcon />}
                color="danger"
                percentage="8.4"
                trend="up"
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
                  <ChartCard title="Sample Distribution">
                    <div className="text-center mb-3">
                      <h3>$36,358</h3>
                      <p className="text-success">
                        <span>+9% </span>
                        <span className="text-secondary">last year</span>
                      </p>
                    </div>
                    <div style={{ height: "200px" }}>
                      <Doughnut data={trafficData} options={doughnutOptions} />
                    </div>
                  </ChartCard>
                </div>
                <div className="col-12">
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
                </div>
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


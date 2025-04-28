import { useSelector } from "react-redux"
import { Card } from "@mui/material"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const options = {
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

const ProductSales = () => {
  const { salesData } = useSelector((state) => state.dashboard)

  return (
    <Card className="card">
      <div className="card-header">
        <h5 className="card-title">Product Sales</h5>
        <div className="badge badge-low">5</div>
      </div>
      <div className="mb-3">
        <h3>$6,820</h3>
        <p className="text-success">
          <span>+9% </span>
          <span className="text-secondary">last year</span>
        </p>
      </div>
      <div style={{ height: "100px" }}>
        <Line data={salesData} options={options} />
      </div>
    </Card>
  )
}

export default ProductSales


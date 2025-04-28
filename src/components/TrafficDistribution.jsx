import { useSelector } from "react-redux"
import { Card } from "@mui/material"
import { Doughnut } from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

const options = {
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

const TrafficDistribution = () => {
  const { trafficData } = useSelector((state) => state.dashboard)

  return (
    <Card className="card">
      <div className="card-header">
        <h5 className="card-title">Sample Distribution</h5>
      </div>
      <div className="text-center mb-3">
        <h3>$36,358</h3>
        <p className="text-success">
          <span>+9% </span>
          <span className="text-secondary">last year</span>
        </p>
      </div>
      <div style={{ height: "200px" }}>
        <Doughnut data={trafficData} options={options} />
      </div>
    </Card>
  )
}

export default TrafficDistribution


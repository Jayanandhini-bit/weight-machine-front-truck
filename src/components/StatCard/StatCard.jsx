import { Tooltip } from "@mui/material"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import "./StatCard.css"

const StatCard = ({ title, value, icon, color, percentage, trend }) => {
  return (
    <div className="stat-card h-100">
      <div className="stat-card-header d-flex justify-content-between align-items-center mb-3">
        <h6 className="stat-card-title d-flex align-items-center mb-0">
          {title}
          <Tooltip title="More information" arrow>
            <InfoOutlinedIcon fontSize="small" className="ms-2" />
          </Tooltip>
        </h6>
      </div>
      <div className="stat-card-body d-flex justify-content-between align-items-center mb-3">
        <div className="stat-card-value">{value}</div>
        <div className={`stat-card-icon ${color} d-flex align-items-center justify-content-center`}>{icon}</div>
      </div>
      <div className="stat-card-footer d-flex align-items-center">
        <div className={`stat-card-percentage ${trend} me-2`}>
          {trend === "up" ? "↑" : "↓"} {percentage}%
        </div>
        <div className="stat-card-period text-muted">vs last month</div>
      </div>
    </div>
  )
}

export default StatCard


import { IconButton } from "@mui/material"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import "./ChartCard.css"

const ChartCard = ({ title, children }) => {
  return (
    <div className="chart-card h-100">
      <div className="chart-card-header d-flex justify-content-between align-items-center mb-4">
        <h5 className="chart-card-title mb-0">{title}</h5>
        <IconButton size="small">
          <MoreVertIcon fontSize="small" />
        </IconButton>
      </div>
      <div className="chart-card-body">{children}</div>
    </div>
  )
}

export default ChartCard


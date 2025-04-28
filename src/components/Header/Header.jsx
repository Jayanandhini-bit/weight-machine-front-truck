import { Badge, Avatar } from "@mui/material"
import NotificationsIcon from "@mui/icons-material/Notifications"
import SearchIcon from "@mui/icons-material/Search"
import "./Header.css"

const Header = () => {
  return (
    <div className="header d-flex justify-content-between align-items-center">
      <div className="header-left">
        <h1 className="page-title">Dashboard</h1>
      </div>
      <div className="header-right d-flex align-items-center">
        <div className="search-box d-none d-md-flex">
          <SearchIcon />
          <input type="text" placeholder="Search..." />
        </div>
        <div className="notification-icon mx-3">
          <Badge badgeContent={3} color="primary">
            <NotificationsIcon />
          </Badge>
        </div>
        <div className="user-profile">
          <Avatar src="/placeholder.svg?height=40&width=40" alt="User" />
        </div>
      </div>
    </div>
  )
}

export default Header


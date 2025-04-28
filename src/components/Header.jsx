"use client"
import { useSelector } from "react-redux"
import { IconButton, Badge, Avatar } from "@mui/material"
import { Notifications, Menu } from "@mui/icons-material"

const Header = ({ toggleSidebar }) => {
  const { user } = useSelector((state) => state.auth)

  return (
    <div className="header">
      <IconButton onClick={toggleSidebar} size="small">
        <Menu />
      </IconButton>
      <div className="d-flex align-items-center">
        <IconButton size="small" className="me-3">
          <Badge badgeContent={1} color="primary">
            <Notifications />
          </Badge>
        </IconButton>
        <Avatar src="/placeholder.svg?height=40&width=40" alt={user?.name || "User"} sx={{ width: 40, height: 40 }} />
      </div>
    </div>
  )
}

export default Header


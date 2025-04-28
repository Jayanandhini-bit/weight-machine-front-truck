// import { useSelector } from "react-redux"
// import { Card, IconButton } from "@mui/material"
// import { MoreVert } from "@mui/icons-material"

// const WeightDataTable = () => {
//   const { weightData } = useSelector((state) => state.dashboard)

//   return (
//     <Card className="card">
//       <div className="card-header">
//         <h5 className="card-title">Weight Data</h5>
//         <IconButton size="small">
//           <MoreVert fontSize="small" />
//         </IconButton>
//       </div>
//       <div className="table-responsive">
//         <table className="table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Weight Data</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {weightData.map((item) => (
//               <tr key={item.id}>
//                 <td>{item.id}</td>
//                 <td>{item.name}</td>
//                 <td>{item.weightData}</td>
//                 <td>
//                   <span className={`badge ${item.status === "Online" ? "badge-online" : "badge-offline"}`}>
//                     {item.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </Card>
//   )
// }

// export default WeightDataTable


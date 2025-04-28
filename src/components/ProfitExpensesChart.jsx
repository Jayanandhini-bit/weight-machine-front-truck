// import { useSelector } from "react-redux"
// import { Card, IconButton } from "@mui/material"
// import { MoreVert } from "@mui/icons-material"
// import { Bar } from "react-chartjs-2"
// import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js"

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

// const options = {
//   responsive: true,
//   maintainAspectRatio: false,
//   plugins: {
//     legend: {
//       position: "bottom",
//       labels: {
//         boxWidth: 10,
//         usePointStyle: true,
//         pointStyle: "circle",
//       },
//     },
//     tooltip: {
//       backgroundColor: "#fff",
//       titleColor: "#111827",
//       bodyColor: "#6b7280",
//       borderColor: "#e5e7eb",
//       borderWidth: 1,
//       padding: 10,
//       boxPadding: 5,
//       usePointStyle: true,
//       callbacks: {
//         labelPointStyle: () => ({
//           pointStyle: "circle",
//           rotation: 0,
//         }),
//       },
//     },
//   },
//   scales: {
//     x: {
//       grid: {
//         display: false,
//       },
//     },
//     y: {
//       grid: {
//         borderDash: [2, 4],
//         color: "#e5e7eb",
//       },
//       ticks: {
//         stepSize: 3,
//       },
//     },
//   },
// }

// const ProfitExpensesChart = () => {
//   const { profitData } = useSelector((state) => state.dashboard)

//   return (
//     <Card className="card">
//       <div className="card-header">
//         <h5 className="card-title">Profit & Expenses</h5>
//         <IconButton size="small">
//           <MoreVert fontSize="small" />
//         </IconButton>
//       </div>
//       <div style={{ height: "300px" }}>
//         <Bar data={profitData} options={options} />
//       </div>
//     </Card>
//   )
// }

// export default ProfitExpensesChart


import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  profitData: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Income",
        data: [9, 4, 2, 5, 3, 0, 0],
        backgroundColor: "#0d6efd",
        borderColor: "#0d6efd",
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
  },
  trafficData: {
    labels: ["Organic", "Referral"],
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#0d6efd", "#ff7a7a"],
        borderWidth: 0,
      },
    ],
  },
  salesData: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Sales",
        data: [30, 40, 35, 50, 45, 60, 55, 65, 75, 70, 80, 85],
        fill: false,
        borderColor: "#0d6efd",
        tension: 0.4,
      },
    ],
  },
  weightData: [
    {
      id: 1,
      name: "John Smith",
      weightData: "185 lbs",
      status: "Online",
    },
    {
      id: 2,
      name: "Emily Johnson",
      weightData: "142 lbs",
      status: "Offline",
    },
    {
      id: 3,
      name: "Michael Brown",
      weightData: "210 lbs",
      status: "Online",
    },
    {
      id: 4,
      name: "Sarah Davis",
      weightData: "135 lbs",
      status: "Online",
    },
    {
      id: 5,
      name: "David Wilson",
      weightData: "195 lbs",
      status: "Offline",
    },
  ],
  loading: false,
  error: null,
}

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    fetchDataStart: (state) => {
      state.loading = true
      state.error = null
    },
    fetchDataSuccess: (state, action) => {
      return {
        ...state,
        ...action.payload,
        loading: false,
        error: null,
      }
    },
    fetchDataFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    },
  },
})

export const { fetchDataStart, fetchDataSuccess, fetchDataFailure } = dashboardSlice.actions

// Async thunk action
export const fetchDashboardData = () => async (dispatch) => {
  try {
    dispatch(fetchDataStart())
    // In a real app, you would make an API call here
    // For demo purposes, we'll just use the initial state
    setTimeout(() => {
      dispatch(fetchDataSuccess(initialState))
    }, 1000)
  } catch (error) {
    dispatch(fetchDataFailure(error.message))
  }
}

export default dashboardSlice.reducer


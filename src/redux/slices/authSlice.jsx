import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
  user: JSON.parse(localStorage.getItem("user")) || null,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true
      state.user = action.payload
      state.loading = false
      state.error = null
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("user", JSON.stringify(action.payload))
    },
    loginFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      localStorage.removeItem("isAuthenticated")
      localStorage.removeItem("user")
    },
    registerStart: (state) => {
      state.loading = true
      state.error = null
    },
    registerSuccess: (state, action) => {
      state.isAuthenticated = true
      state.user = action.payload
      state.loading = false
      state.error = null
      localStorage.setItem("isAuthenticated", "true")
      localStorage.setItem("user", JSON.stringify(action.payload))
    },
    registerFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, registerStart, registerSuccess, registerFailure } =
  authSlice.actions

// Async thunk actions
export const login = (credentials) => async (dispatch) => {
  try {
    dispatch(loginStart())
    // In a real app, you would make an API call here
    // For demo purposes, we'll simulate a successful login
    setTimeout(() => {
      const user = {
        id: 1,
        name: "John Doe",
        email: credentials.email,
      }
      dispatch(loginSuccess(user))
    }, 1000)
  } catch (error) {
    dispatch(loginFailure(error.message))
  }
}

export const register = (userData) => async (dispatch) => {
  try {
    dispatch(registerStart())
    // In a real app, you would make an API call here
    // For demo purposes, we'll simulate a successful registration
    setTimeout(() => {
      const user = {
        id: 1,
        name: userData.name,
        email: userData.email,
      }
      dispatch(registerSuccess(user))
    }, 1000)
  } catch (error) {
    dispatch(registerFailure(error.message))
  }
}

export default authSlice.reducer


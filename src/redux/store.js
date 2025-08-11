import { configureStore } from '@reduxjs/toolkit'
// import todoReducer from "./reduxTask/todoslice"
import todoReducer from "./reduxTask/todoslice"

export default configureStore({
  reducer: {
       todolistStore:todoReducer
  }
})
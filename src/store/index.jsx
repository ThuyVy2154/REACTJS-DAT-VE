import { configureStore } from "@reduxjs/toolkit";
import bookingMovieReducer from "../booking-movie-redux/slice";

export const store = configureStore({
  reducer: {
    bookingMovieReducer,
  },
});
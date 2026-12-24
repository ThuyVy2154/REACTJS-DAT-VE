import { createSlice } from "@reduxjs/toolkit";
import data from "./danhSachGhe.json";

const initialState = {
  danhSachGhe: data,
  name: "",
  numberOfSeats: "",
  isSelecting: false,
  isConfirmed: false,
  selectedSeats: [],
  bookingResult: null,
};

const bookingMovieSlice = createSlice({
  name: "bookingMovieSlice",
  initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },

    setNumberOfSeats: (state, action) => {
      state.numberOfSeats = action.payload;
    },

    startSelecting: (state) => {
      state.isSelecting = true;
      state.isConfirmed = false;
      state.selectedSeats = [];
    },

    toggleSeat: (state, action) => {
      const ghe = action.payload;
      if (!state.isSelecting || state.isConfirmed || ghe.daDat) return;

      const index = state.selectedSeats.findIndex(
        (item) => item.soGhe === ghe.soGhe
      );

      if (index !== -1) {
        state.selectedSeats.splice(index, 1);
      } else if (state.selectedSeats.length < Number(state.numberOfSeats)) {
        state.selectedSeats.push(ghe);
      }
    },

    // Hủy 1 ghế từ nút X trên bảng bên phải
    removeSeat: (state, action) => {
      if (state.isConfirmed) return;
      const soGhe = action.payload;
      state.selectedSeats = state.selectedSeats.filter(
        (item) => item.soGhe !== soGhe
      );
    },

    confirmSelection: (state) => {
      state.isConfirmed = true;
      state.bookingResult = {
        name: state.name,
        numberOfSeats: state.numberOfSeats,
        seats: state.selectedSeats.map((ghe) => ghe.soGhe),
      };
    },
  },
});

export const {
  setName,
  setNumberOfSeats,
  startSelecting,
  toggleSeat,
  removeSeat,
  confirmSelection,
} = bookingMovieSlice.actions;

export default bookingMovieSlice.reducer;
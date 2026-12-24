import { useDispatch, useSelector } from "react-redux";
import { toggleSeat } from "./slice";

export default function HangGhe({ hangGhe, soHangGhe }) {
  const dispatch = useDispatch();
  const { selectedSeats, isSelecting, isConfirmed } = useSelector(
    (state) => state.bookingMovieReducer
  );

  const renderColNumbers = () => {
    return hangGhe.danhSachGhe.map((item, index) => (
      <span
        key={item.soGhe}
        className={`w-10 h-9 sm:w-11 sm:h-9 inline-flex items-center justify-center text-base sm:text-lg font-bold text-amber-300 ${
          index === 5 ? "ml-5 sm:ml-7" : ""
        }`}
      >
        {item.soGhe}
      </span>
    ));
  };

  const renderSeats = () => {
    return hangGhe.danhSachGhe.map((ghe, index) => {
      const isSelected = selectedSeats.some((item) => item.soGhe === ghe.soGhe);
      const aisleClass = index === 5 ? "ml-5 sm:ml-7" : "";

      let colorClass = "bg-white border-orange-400 text-slate-900";
      let interactiveClass =
        isSelecting && !isConfirmed
          ? "cursor-pointer hover:bg-orange-100 hover:scale-105"
          : "cursor-not-allowed opacity-85";

      if (ghe.daDat) {
        colorClass = "bg-orange-400 border-orange-400 text-slate-950";
        interactiveClass = "cursor-not-allowed";
      } else if (isSelected) {
        colorClass =
          "bg-[#6dee6d] border-[#6dee6d] text-slate-950 shadow-md shadow-green-400/40 scale-105";
        interactiveClass = !isConfirmed ? "cursor-pointer" : "cursor-default";
      }

      return (
        <button
          key={ghe.soGhe}
          type="button"
          title={ghe.daDat ? `Ghế ${ghe.soGhe} đã được đặt` : `Ghế ${ghe.soGhe}`}
          disabled={!isSelecting || isConfirmed || ghe.daDat}
          onClick={() => dispatch(toggleSeat(ghe))}
          className={`w-10 h-9 sm:w-11 sm:h-9 border-2 rounded-md text-xs sm:text-sm font-bold flex items-center justify-center transition-all ${colorClass} ${interactiveClass} ${aisleClass}`}
        >
          {ghe.soGhe}
        </button>
      );
    });
  };

  return (
    <div
      className={`flex items-center justify-center gap-1.5 sm:gap-2 ${
        hangGhe.hang === "E" ? "mb-6" : "mb-2"
      }`}
    >
      <span className="w-7 sm:w-8 text-lg sm:text-xl font-bold text-amber-300 text-center">
        {hangGhe.hang}
      </span>
      <div className="flex items-center gap-1.5 sm:gap-2">
        {soHangGhe === 0 ? renderColNumbers() : renderSeats()}
      </div>
    </div>
  );
}
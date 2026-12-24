import { useDispatch, useSelector } from "react-redux";
import { confirmSelection } from "./slice";

export default function ThongTinDatGhe() {
  const dispatch = useDispatch();
  const { isSelecting, isConfirmed, numberOfSeats, selectedSeats, bookingResult } =
    useSelector((state) => state.bookingMovieReducer);

  const handleConfirm = () => {
    if (!isSelecting) {
      alert(
        "Vui lòng nhập họ tên, số lượng ghế và bấm 'Bắt đầu chọn ghế' trước."
      );
      return;
    }

    if (selectedSeats.length !== Number(numberOfSeats)) {
      alert(
        `Vui lòng chọn đủ ${numberOfSeats} ghế (hiện tại đã chọn: ${selectedSeats.length} ghế).`
      );
      return;
    }

    dispatch(confirmSelection());
  };

  return (
    <div className="w-full flex flex-col items-center">
      <button
        type="button"
        disabled={isConfirmed}
        onClick={handleConfirm}
        className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-400 text-slate-950 font-bold text-base rounded-lg cursor-pointer transition-colors shadow-lg"
      >
        Xác nhận đặt ghế
      </button>

      {/* Bảng kết quả */}
      <div className="w-full bg-white rounded-xl p-5 mt-6 shadow-xl overflow-x-auto">
        <table className="w-full border border-slate-300 border-collapse text-base text-slate-900">
          <thead>
            <tr className="bg-slate-200">
              <th className="border border-slate-300 py-3 px-4 w-1/3 font-bold text-center">
                Họ và tên
              </th>
              <th className="border border-slate-300 py-3 px-4 w-1/3 font-bold text-center">
                Số lượng ghế
              </th>
              <th className="border border-slate-300 py-3 px-4 w-1/3 font-bold text-center">
                Ghế đã chọn
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="h-14 bg-white">
              <td className="border border-slate-300 py-3 px-4 font-semibold text-slate-900 align-middle">
                {bookingResult?.name || ""}
              </td>
              <td className="border border-slate-300 py-3 px-4 font-semibold text-slate-900 text-center align-middle">
                {bookingResult?.numberOfSeats || ""}
              </td>
              <td className="border border-slate-300 py-3 px-4 font-bold text-emerald-700 align-middle">
                {bookingResult ? bookingResult.seats.join(", ") : ""}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
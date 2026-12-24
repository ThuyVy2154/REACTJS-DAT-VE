import { useDispatch, useSelector } from "react-redux";
import { removeSeat } from "./slice";

export default function DanhSachGheChon() {
  const dispatch = useDispatch();
  const { selectedSeats, isConfirmed } = useSelector(
    (state) => state.bookingMovieReducer
  );

  const tongTien = selectedSeats.reduce((total, ghe) => total + ghe.gia, 0);

  return (
    <div className="w-full text-white">
      <h2 className="text-2xl sm:text-2xl font-extrabold uppercase tracking-wide text-white text-center lg:text-left mb-6">
        Danh sách ghế đã chọn
      </h2>

      {/* 3 trạng thái ghế */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded bg-orange-400 border-2 border-orange-400 inline-block shrink-0" />
          <span className="text-lg font-bold">Ghế đã đặt</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded bg-[#6dee6d] border-2 border-[#6dee6d] inline-block shrink-0" />
          <span className="text-lg font-bold">Ghế đang chọn</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded bg-white border-2 border-orange-400 inline-block shrink-0" />
          <span className="text-lg font-bold">Ghế chưa đặt</span>
        </div>
      </div>

      {/* Danh sách ghế đang chọn */}
      <div className="overflow-x-auto">
        <table className="w-full border border-slate-400/80 border-collapse text-left bg-black/35">
          <thead>
            <tr className="border-b border-slate-400/80 text-base sm:text-lg font-bold text-white">
              <th className="py-3 px-4 border-r border-slate-400/80">Số ghế</th>
              <th className="py-3 px-4 border-r border-slate-400/80">Giá</th>
              <th className="py-3 px-4 text-center">Hủy</th>
            </tr>
          </thead>
          <tbody>
            {selectedSeats.length === 0 ? (
              <tr className="border-b border-slate-400/60">
                <td
                  colSpan={3}
                  className="py-4 px-4 text-center text-slate-300 italic text-sm"
                >
                  Chưa chọn ghế nào
                </td>
              </tr>
            ) : (
              selectedSeats.map((ghe) => (
                <tr
                  key={ghe.soGhe}
                  className="border-b border-slate-400/60 text-base sm:text-lg font-bold text-amber-400"
                >
                  <td className="py-3 px-4 border-r border-slate-400/80">
                    {ghe.soGhe}
                  </td>
                  <td className="py-3 px-4 border-r border-slate-400/80">
                    {ghe.gia.toLocaleString("vi-VN")}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      disabled={isConfirmed}
                      onClick={() => dispatch(removeSeat(ghe.soGhe))}
                      title={`Hủy ghế ${ghe.soGhe}`}
                      className="text-red-500 hover:text-red-400 disabled:opacity-40 disabled:cursor-not-allowed font-extrabold text-xl cursor-pointer px-2 transition-colors"
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr className="text-base sm:text-lg font-extrabold">
              <td className="py-3 px-4 border-r border-slate-400/80 text-white">
                Tổng tiền
              </td>
              <td className="py-3 px-4 border-r border-slate-400/80 text-amber-400">
                {tongTien.toLocaleString("vi-VN")}
              </td>
              <td className="py-3 px-4" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
import { useDispatch, useSelector } from "react-redux";
import { setName, setNumberOfSeats, startSelecting } from "./slice";
import HangGhe from "./hangGhe";
import ThongTinDatGhe from "./thongTinDatGhe";
import DanhSachGheChon from "./danhSachGheChon";

export default function BookingMovie() {
  const dispatch = useDispatch();
  const { danhSachGhe, name, numberOfSeats, isSelecting, selectedSeats } =
    useSelector((state) => state.bookingMovieReducer);

  const handleStartSelecting = () => {
    const qty = Number(numberOfSeats);
    const availableCount = danhSachGhe
      .slice(1)
      .flatMap((row) => row.danhSachGhe)
      .filter((ghe) => !ghe.daDat).length;

    if (!name.trim() || !qty || qty <= 0) {
      alert("Vui lòng nhập họ tên và số lượng ghế hợp lệ.");
      return;
    }

    if (qty > availableCount) {
      alert(`Hiện chỉ còn ${availableCount} ghế trống.`);
      return;
    }

    dispatch(startSelecting());
  };

  return (
    <div
      className="min-h-screen w-full bg-slate-950 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bgmovie.jpg')" }}
    >
      <div className="min-h-screen w-full bg-slate-950/75 py-8 px-4">
        <div className="max-w-7xl mx-auto bg-slate-900/85 border border-slate-700 rounded-2xl p-6 sm:p-8 text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cột trái: Form + Sơ đồ ghế + Xác nhận */}
          <div className="lg:col-span-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-400 uppercase tracking-wider text-center mb-2">
              Đặt Vé Xem Phim
            </h1>
            <p className="text-slate-300 text-base text-center mb-6">
              Vui lòng điền đầy đủ thông tin bên dưới và chọn ghế của bạn
            </p>

            {/* Form nhập Họ tên & Số lượng ghế */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-base font-semibold text-slate-100 mb-2">
                  Họ và tên <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nhập họ tên của bạn..."
                  value={name}
                  disabled={isSelecting}
                  onChange={(e) => dispatch(setName(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-800 border-2 border-slate-600 rounded-lg text-base text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-base font-semibold text-slate-100 mb-2">
                  Số lượng ghế <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  placeholder="Nhập số lượng ghế..."
                  value={numberOfSeats}
                  disabled={isSelecting}
                  onChange={(e) => dispatch(setNumberOfSeats(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-800 border-2 border-slate-600 rounded-lg text-base text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 disabled:opacity-60"
                />
              </div>
            </div>

            <div className="mb-6">
              <button
                type="button"
                disabled={isSelecting}
                onClick={handleStartSelecting}
                className="px-7 py-2.5 bg-amber-400 hover:bg-amber-300 disabled:bg-slate-700 disabled:text-slate-400 text-slate-950 font-bold text-base rounded-lg cursor-pointer transition-colors shadow-lg"
              >
                Bắt đầu chọn ghế
              </button>
            </div>

            {isSelecting && (
              <div className="flex justify-center mb-4">
                <div className="bg-amber-400 text-slate-950 font-bold text-base px-6 py-2 rounded-full shadow-md">
                  Vui lòng chọn ghế của bạn ngay! (Đã chọn:{" "}
                  {selectedSeats.length}/{numberOfSeats})
                </div>
              </div>
            )}

            {/* Sơ đồ ghế */}
            <div className="overflow-x-auto py-2">
              <div className="min-w-max mx-auto">
                {danhSachGhe.map((hangGhe, index) => (
                  <HangGhe
                    key={hangGhe.hang || "header"}
                    hangGhe={hangGhe}
                    soHangGhe={index}
                  />
                ))}
              </div>
            </div>

            {/* Thanh màn hình */}
            <div className="w-full bg-amber-400 text-slate-950 font-extrabold text-center py-3 my-6 rounded-lg tracking-[0.35em] uppercase text-base sm:text-lg shadow-lg">
              Màn Hình Phía Này
            </div>

            {/* Nút Xác nhận & Bảng kết quả */}
            <ThongTinDatGhe />
          </div>

          {/* Cột phải: Danh sách ghế chọn + Giá + Hủy + Tổng tiền */}
          <div className="lg:col-span-4 lg:sticky lg:top-8">
            <DanhSachGheChon />
          </div>
        </div>
      </div>
    </div>
  );
}
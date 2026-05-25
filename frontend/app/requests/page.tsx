"use client";

import { useEffect, useState } from "react";

type RequestItem = {
  id: string;
  tourName: string;
  departureDate: string;
  tourType: number;
  guestCount: number;
  totalCost: number;
  status: number;
  createdAt: string;
};

type RequestDetail = RequestItem & {
  personInCharge: string;
  services: {
    serviceType: string;
    serviceName: string;
    supplier: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    note: string;
  }[];
  warnings: string[];
};

export default function RequestsPage() {
  const [data, setData] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [selected, setSelected] = useState<RequestDetail | null>(null);
  const [open, setOpen] = useState(false);

  // ===== FETCH LIST =====
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5186/api/requests");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ===== FETCH DETAIL =====
  const openDetail = async (id: string) => {
    const res = await fetch(`http://localhost:5186/api/requests/${id}`);
    const json = await res.json();
    setSelected(json);
    setOpen(true);
  };

  // Badge hiển thị loại tour
  const getTourTypeBadge = (type: number) => {
    switch (type) {
      case 1:
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-blue-50 text-blue-600 border border-blue-100">FIT</span>;
      case 2:
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-purple-50 text-purple-600 border border-purple-100">GIT</span>;
      case 3:
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-indigo-50 text-indigo-600 border border-indigo-100">MICE</span>;
      default:
        return null;
    }
  };

  // Badge hiển thị trạng thái xử lý hồ sơ
  const renderStatusBadge = (status: number) => {
    switch (status) {
      case 1:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
            ● Đã tiếp nhận
          </span>
        );
      case 2:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
            ● Chờ duyệt quản lý
          </span>
        );
      case 3:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
            ● Đã duyệt
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-800 border border-red-200">
            Không xác định
          </span>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6 text-gray-800 antialiased">
      {/* TITLE */}
      <div className="flex justify-between items-center pb-2 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Danh sách phiếu đặt tour
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Quản lý và xét duyệt các yêu cầu dịch vụ tour.</p>
        </div>
      </div>

      {/* LIST */}
      <div className="bg-white border border-gray-200/80 rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-2"></div>
            <p className="text-sm text-gray-400 font-medium">Đang tải dữ liệu hệ thống...</p>
          </div>
        ) : data.length === 0 ? (
          <p className="p-12 text-center text-sm text-gray-400 italic">Không có phiếu đề nghị nào được tìm thấy.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-gray-50/70 text-gray-500 uppercase text-xs font-semibold tracking-wider border-b border-gray-200/60">
                <tr>
                  <th className="p-4 pl-6">Tên Tour</th>
                  <th className="p-4">Ngày khởi hành</th>
                  <th className="p-4 text-center">Số Khách</th>
                  <th className="p-4">Tổng chi phí</th>
                  <th className="p-4">Trạng thái</th>
                  <th className="p-4 pr-6 text-right">Hành động</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {data.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-blue-50/30 transition-colors duration-150 group"
                  >
                    <td className="p-4 pl-6">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {item.tourName}
                        </span>
                        {getTourTypeBadge(item.tourType)}
                      </div>
                    </td>
                    <td className="p-4 text-gray-600">
                      {new Date(item.departureDate).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="p-4 text-center font-medium text-gray-700">{item.guestCount}</td>
                    <td className="p-4 font-bold text-emerald-600">
                      {item.totalCost.toLocaleString()} đ
                    </td>
                    <td className="p-4">{renderStatusBadge(item.status)}</td>
                    <td className="p-4 pr-6 text-right">
                      <button
                        onClick={() => openDetail(item.id)}
                        className="inline-flex items-center px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-blue-600 shadow-sm hover:bg-blue-50 hover:border-blue-200 transition-all"
                      >
                        Xem chi tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ===== MODAL CHI TIẾT ===== */}
      {open && selected && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all animate-fadeIn">
          <div className="bg-white w-full max-w-3xl max-h-[85vh] overflow-hidden rounded-2xl shadow-xl border border-gray-150 flex flex-col">
            
            {/* MODAL HEADER */}
            <div className="flex justify-between items-start p-6 border-b border-gray-100 bg-gray-50/50">
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-xl font-bold text-gray-900">{selected.tourName}</h2>
                  {getTourTypeBadge(selected.tourType)}
                </div>
                <p className="text-xs font-mono text-gray-400 mt-1">Mã định danh: {selected.id}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex items-center justify-center w-8 h-8 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
              >
                <span className="text-lg font-bold">✕</span>
              </button>
            </div>

            {/* MODAL BODY (SCROLLABLE) */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* THÔNG TIN CHUNG */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-gray-100 p-4 rounded-xl shadow-inner-sm">
                <div className="text-sm">
                  <span className="text-gray-400 font-medium block text-xs uppercase tracking-wider mb-0.5">Ngày khởi hành</span>
                  <span className="text-gray-800 font-semibold">{new Date(selected.departureDate).toLocaleDateString("vi-VN")}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400 font-medium block text-xs uppercase tracking-wider mb-0.5">Quy mô khách</span>
                  <span className="text-gray-800 font-semibold">{selected.guestCount} Người lớn</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400 font-medium block text-xs uppercase tracking-wider mb-0.5">Người phụ trách</span>
                  <span className="text-gray-800 font-semibold">{selected.personInCharge || "Chưa phân công"}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400 font-medium block text-xs uppercase tracking-wider mb-0.5">Trạng thái phiếu</span>
                  <div className="mt-0.5">{renderStatusBadge(selected.status)}</div>
                </div>
              </div>

              {/* DANH SÁCH DỊCH VỤ CHI TIẾT */}
              <div className="space-y-3">
                <h3 className="font-bold text-gray-900 text-sm tracking-wide uppercase">
                  Chi tiết hạng mục dịch vụ ({selected.services.length})
                </h3>

                <div className="space-y-3">
                  {selected.services.map((s, i) => (
                    <div
                      key={i}
                      className="border border-gray-150 rounded-xl p-4 bg-white hover:shadow-sm transition-shadow space-y-2 relative overflow-hidden"
                    >
                      {/* Cột màu phân loại dịch vụ */}
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-blue-500/80"></div>
                      
                      <div className="pl-2 flex justify-between items-start">
                        <div>
                          <div className="font-bold text-gray-900 text-base">{s.serviceName}</div>
                          <div className="text-xs text-gray-500 mt-0.5 font-medium">
                            Phân loại: <span className="text-gray-700">{s.serviceType}</span> • Đối tác: <span className="text-gray-700">{s.supplier}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-gray-400 block font-medium">Thành tiền</span>
                          <span className="text-emerald-600 font-bold text-base">
                            {s.lineTotal.toLocaleString()} đ
                          </span>
                        </div>
                      </div>

                      <div className="pl-2 pt-2 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
                        <div>
                          Định lượng đơn giá: <span className="font-semibold text-gray-700">{s.quantity}</span> × <span className="font-semibold text-gray-700">{s.unitPrice.toLocaleString()} đ</span>
                        </div>
                        {s.note && (
                          <div className="italic text-gray-400 max-w-xs truncate" title={s.note}>
                            * Lưu ý: {s.note}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* HỆ THỐNG CẢNH BÁO (WARNINGS) */}
              {selected.warnings && selected.warnings.length > 0 && (
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-sm flex gap-3">
                  <span className="text-rose-500 text-lg font-bold">⚠️</span>
                  <div>
                    <div className="font-bold text-rose-800 mb-0.5">Cảnh báo hệ thống phát hiện</div>
                    <ul className="list-disc ml-4 text-rose-700 space-y-0.5 text-xs font-medium">
                      {selected.warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* MODAL FOOTER */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center px-6">
              <div className="text-sm font-medium text-gray-500">
                Tổng định mức chi phí dự toán:
              </div>
              <div className="text-2xl text-emerald-600 font-black">
                {selected.totalCost.toLocaleString()} đ
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
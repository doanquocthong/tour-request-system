"use client";

import { useState } from "react";

type Service = {
  serviceType: string;
  serviceName: string;
  supplier: string;
  quantity: number;
  unitPrice: number;
  note: string;
};

type FormState = {
  tourName: string;
  departureDate: string;
  personInCharge: string;
  tourType: number;
  guestCount: number;
  services: Service[];
};

export default function CreatePage() {
  const [form, setForm] = useState<FormState>({
    tourName: "",
    departureDate: "",
    personInCharge: "",
    tourType: 1,
    guestCount: 0,
    services: [],
  });

  const [loading, setLoading] = useState(false);

  const addService = () => {
    setForm((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          serviceType: "",
          serviceName: "",
          supplier: "",
          quantity: 1,
          unitPrice: 0,
          note: "",
        },
      ],
    }));
  };

  const updateService = (
    index: number,
    field: keyof Service,
    value: string | number
  ) => {
    setForm((prev) => {
      const updated = [...prev.services];
      let safeValue = value;  
      if (field === "quantity" || field === "unitPrice") {
        safeValue = Number(value) < 0 ? 0 : Number(value);
      }
      updated[index] = { ...updated[index], [field]: safeValue };
      return { ...prev, services: updated };
    });
  };

  const deleteService = (index: number) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  const total = form.services.reduce(
    (sum, s) => sum + s.quantity * s.unitPrice,
    0
  );

  // 🆕 HÀM SỬ LÝ SUBMIT VÀ INTEGRATE API
  const submit = async () => {
    // 1. Validation nhanh phía Client
    if (!form.tourName.trim()) return alert("Vui lòng nhập tên tour");
    if (!form.departureDate) return alert("Vui lòng chọn ngày khởi hành");
    if (form.guestCount <= 0) return alert("Số lượng khách phải lớn hơn 0");

    // 🌟 Kiểm tra logic đặc thù cho Tour MICE (Loại tour = 3) và khách < 10
    if (form.tourType === 3 && form.guestCount < 10) {
      const confirmProceed = window.confirm(
        "Tour MICE thông thường gồm ít nhất 10 người, bạn vẫn muốn tiếp tục chứ?"
      );
      if (!confirmProceed) return; // Dừng lại nếu user chọn Cancel
    }

    if (form.services.length === 0) return alert("Vui lòng thêm ít nhất một dịch vụ");
    
    const hasInvalidService = form.services.some(
      s => !s.serviceType.trim() || !s.serviceName.trim() || s.quantity <= 0
    );
    if (hasInvalidService) {
      return alert("Vui lòng điền đầy đủ loại, tên và số lượng hợp lệ cho các dịch vụ!");
    }

    setLoading(true);

    try {
      // Chuẩn hóa ngày sang ISO chuỗi theo định dạng API yêu cầu (2026-05-25T02:41:48.097Z)
      const isoDepartureDate = new Date(form.departureDate).toISOString();

      // Payload sạch chuẩn payload API đề ra
      const payload = {
        ...form,
        departureDate: isoDepartureDate,
      };

      const response = await fetch("http://localhost:5186/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Lỗi hệ thống: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Response từ API:", data);
      alert("Tạo phiếu đề nghị tour thành công!");
      
      // Reset form nếu cần thiết
      setForm({
        tourName: "",
        departureDate: "",
        personInCharge: "",
        tourType: 1,
        guestCount: 0,
        services: [],
      });

    } catch (error) {
      console.error("Submit Error:", error);
      alert("Đã xảy ra lỗi trong quá trình gửi yêu cầu. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  const inputBaseClass = "block w-full px-3 pt-5 pb-2 text-sm text-gray-900 bg-gray-50/50 border border-gray-200 rounded-lg outline-none appearance-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all peer";
  const labelBaseClass = "absolute text-sm text-gray-400 duration-150 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-3 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-blue-500 pointer-events-none";

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6 text-gray-800">
      <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
        Tạo phiếu đặt tour
      </h1>

      {/* HEADER */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-gray-150 p-6 rounded-2xl shadow-sm">
        <div className="relative">
          <input
            type="text"
            id="tourName"
            className={inputBaseClass}
            placeholder=" "
            value={form.tourName}
            disabled={loading}
            onChange={(e) => setForm({ ...form, tourName: e.target.value })}
          />
          <label htmlFor="tourName" className={labelBaseClass}>
            Tên tour <span className="text-red-500 font-bold ml-0.5">*</span>
          </label>
        </div>

        <div className="relative">
          <input
            type="date"
            id="departureDate"
            className={`${inputBaseClass} text-gray-600`}
            placeholder=" "
            value={form.departureDate}
            disabled={loading}
            onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
          />
          <label htmlFor="departureDate" className={labelBaseClass}>
            Ngày khởi hành <span className="text-red-500 font-bold ml-0.5">*</span>
          </label>
        </div>

        <div className="relative">
          <input
            type="text"
            id="personInCharge"
            className={inputBaseClass}
            placeholder=" "
            value={form.personInCharge}
            disabled={loading}
            onChange={(e) => setForm({ ...form, personInCharge: e.target.value })}
          />
          <label htmlFor="personInCharge" className={labelBaseClass}>Người phụ trách</label>
        </div>

        <div className="relative">
          <select
            id="tourType"
            className={`${inputBaseClass} pt-5 pb-2`}
            value={form.tourType}
            disabled={loading}
            onChange={(e) => setForm({ ...form, tourType: Number(e.target.value) })}
          >
            <option value={1}>FIT</option>
            <option value={2}>GIT</option>
            <option value={3}>MICE</option>
          </select>
          <label htmlFor="tourType" className="absolute text-xs text-blue-500 top-1.5 left-3 pointer-events-none">
            Loại tour
          </label>
        </div>

        <div className="relative md:col-span-2">
          <input
            type="number"
            id="guestCount"
            min="0"
            className={inputBaseClass}
            placeholder=" "
            value={form.guestCount || ""}
            disabled={loading}
            onChange={(e) => {
              const val = Number(e.target.value);
              setForm({ ...form, guestCount: val < 0 ? 0 : val });
            }}
          />
          <label htmlFor="guestCount" className={labelBaseClass}>
            Số khách <span className="text-red-500 font-bold ml-0.5">*</span>
          </label>
        </div>
      </div>

      {/* SERVICES */}
      <div className="bg-white border border-gray-150 p-6 rounded-2xl shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <h2 className="font-semibold text-gray-900 text-lg">
            Danh sách dịch vụ
          </h2>

          <button
            onClick={addService}
            disabled={loading}
            className="inline-flex items-center text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <span className="mr-1 text-base">+</span> Thêm dịch vụ
          </button>
        </div>

        {form.services.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6 italic">Chưa có dịch vụ nào được thêm.</p>
        ) : (
          <div className="space-y-4">
            {form.services.map((s, i) => (
              <div
                key={i}
                className="relative border border-gray-200 rounded-xl p-5 bg-gray-50/50 space-y-3 hover:border-gray-300 hover:shadow-md transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => deleteService(i)}
                  disabled={loading}
                  className="absolute -top-2 -right-2 flex items-center justify-center w-7 h-7 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 shadow-sm transition-all z-20 group disabled:opacity-50"
                  title="Xóa dịch vụ"
                >
                  <span className="text-xs font-bold transform group-hover:scale-110 transition-transform">✕</span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="relative">
                    <input
                      type="text"
                      id={`serviceType-${i}`}
                      className={inputBaseClass}
                      placeholder=" "
                      value={s.serviceType}
                      disabled={loading}
                      onChange={(e) => updateService(i, "serviceType", e.target.value)}
                    />
                    <label htmlFor={`serviceType-${i}`} className={labelBaseClass}>
                      Loại dịch vụ <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      id={`serviceName-${i}`}
                      className={inputBaseClass}
                      placeholder=" "
                      value={s.serviceName}
                      disabled={loading}
                      onChange={(e) => updateService(i, "serviceName", e.target.value)}
                    />
                    <label htmlFor={`serviceName-${i}`} className={labelBaseClass}>
                      Tên dịch vụ <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      id={`supplier-${i}`}
                      className={inputBaseClass}
                      placeholder=" "
                      value={s.supplier}
                      disabled={loading}
                      onChange={(e) => updateService(i, "supplier", e.target.value)}
                    />
                    <label htmlFor={`supplier-${i}`} className={labelBaseClass}>Nhà cung cấp</label>
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      id={`quantity-${i}`}
                      min="1"
                      className={inputBaseClass}
                      placeholder=" "
                      value={s.quantity || ""}
                      disabled={loading}
                      onChange={(e) => updateService(i, "quantity", e.target.value)}
                    />
                    <label htmlFor={`quantity-${i}`} className={labelBaseClass}>
                      Số lượng <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      id={`unitPrice-${i}`}
                      min="0"
                      className={inputBaseClass}
                      placeholder=" "
                      value={s.unitPrice || ""}
                      disabled={loading}
                      onChange={(e) => updateService(i, "unitPrice", e.target.value)}
                    />
                    <label htmlFor={`unitPrice-${i}`} className={labelBaseClass}>
                      Đơn giá <span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      id={`note-${i}`}
                      className={inputBaseClass}
                      placeholder=" "
                      value={s.note}
                      disabled={loading}
                      onChange={(e) => updateService(i, "note", e.target.value)}
                    />
                    <label htmlFor={`note-${i}`} className={labelBaseClass}>Ghi chú</label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="flex justify-between items-center bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
        <div className="text-gray-600 text-sm font-medium">
          Tổng cộng:{" "}
          <span className="text-xl text-emerald-600 font-bold ml-1">
            {total.toLocaleString()} đ
          </span>
        </div>

        <button
          onClick={submit}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-700 shadow-sm hover:shadow active:scale-[0.98] transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Đang gửi..." : "Gửi yêu cầu"}
        </button>
      </div>
    </div>
  );
}
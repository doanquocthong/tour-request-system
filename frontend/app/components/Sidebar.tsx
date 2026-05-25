"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="w-64 border-r bg-white flex flex-col min-h-screen">
      {/* LOGO */}
      <div className="p-4 border-b flex items-center">
        <img
          src="https://travel.com.vn/api/image-proxy?url=https%3A%2F%2Fs3.hcm-1.cloud.cmctelecom.vn%2Fstatic%2Flogos%2Fvtv-logo-small.png"
          alt="logo"
          className="w-[120px]"
        />
      </div>

      {/* MENU */}
      <nav className="flex flex-col p-3 gap-2 text-sm">
        <Link
          href="/create"
          className={`px-3 py-2 rounded transition ${
            isActive("/create")
              ? "bg-blue-600 text-white"
              : "hover:bg-gray-100 text-gray-700"
          }`}
        >
          ➕ Tạo phiếu
        </Link>

        <Link
          href="/requests"
          className={`px-3 py-2 rounded transition ${
            isActive("/requests")
              ? "bg-blue-600 text-white"
              : "hover:bg-gray-100 text-gray-700"
          }`}
        >
          📄 Danh sách phiếu
        </Link>
      </nav>
    </div>
  );
}
// app/components/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[rgb(0,73,77)] text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Name */}
        <Link href="/" className="text-xl font-bold">
          دروسي
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className="hover:text-[rgb(241,190,26)] transition">
            الرئيسية
          </Link>
          <Link
            href="/about"
            className="hover:text-[rgb(241,190,26)] transition"
          >
            عن المنصة
          </Link>
          <Link
            href="/courses"
            className="hover:text-[rgb(241,190,26)] transition"
          >
            الدورات
          </Link>
          <Link
            href="/contact"
            className="hover:text-[rgb(241,190,26)] transition"
          >
            تواصل
          </Link>

          {/* Language Switch */}
          <button className="px-3 py-1 rounded bg-[rgb(247,236,219)] text-[rgb(0,73,77)] font-medium hover:opacity-80 transition">
            EN
          </button>

          {/* CTA */}
          <button className="px-4 py-2 rounded bg-[rgb(241,190,26)] text-[rgb(0,73,77)] font-semibold hover:opacity-90 transition">
            سجل الآن
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none cursor-pointer"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="flex flex-col gap-4 mt-4 md:hidden bg-[rgb(0,73,77)] px-4 py-2 rounded-lg">
          <Link href="/" className="hover:text-[rgb(241,190,26)]">
            الرئيسية
          </Link>
          <Link href="/about" className="hover:text-[rgb(241,190,26)]">
            عن المدرسة
          </Link>
          <Link href="/courses" className="hover:text-[rgb(241,190,26)]">
            الدورات
          </Link>
          <Link href="/contact" className="hover:text-[rgb(241,190,26)]">
            تواصل
          </Link>

          <div className="flex gap-2">
            <button className="px-3 py-1 rounded bg-[rgb(247,236,219)] text-[rgb(0,73,77)] font-medium">
              EN
            </button>
            <button className="flex-1 px-4 py-2 rounded bg-[rgb(241,190,26)] text-[rgb(0,73,77)] font-semibold">
              سجل الآن
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

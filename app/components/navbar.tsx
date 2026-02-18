 "use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white sticky top-0 z-50">
      <div className="mx-auto flex container items-center justify-between py-4 md:py-6 px-4 md:px-0">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-brand-blue/5 border border-brand-blue/20">
            <span className="text-[16px] md:text-[18px] font-black text-brand-blue leading-none">
              PD
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[18px] md:text-[22px] font-extrabold tracking-tight text-brand-blue">
              Pet Doctor
            </span>
            <span className="text-[16px] md:text-[18px] font-semibold tracking-tight text-brand-green">
              at Home
            </span>
          </div>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-10 lg:gap-12 text-sm lg:text-md font-extrabold tracking-widest text-brand-dark uppercase">
          <a href="#" className="hover:text-brand-blue transition-colors duration-150">
            Services
          </a>
          <a href="#" className="hover:text-brand-blue transition-colors duration-150">
            How It Works
          </a>
          <a href="#" className="hover:text-brand-blue transition-colors duration-150">
            About Us
          </a>
          <a href="#" className="hover:text-brand-blue transition-colors duration-150">
            FAQs
          </a>
          <a href="#" className="hover:text-brand-blue transition-colors duration-150">
            Contact
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-gray-200 bg-white p-2 text-brand-dark shadow-sm hover:bg-gray-50 transition-colors"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setIsOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`absolute right-0 top-0 h-full w-64 bg-white shadow-2xl border-l border-gray-200 transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <span className="text-xs font-extrabold tracking-widest text-brand-dark uppercase">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white p-2 text-brand-dark hover:bg-gray-50 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 px-6 py-6 text-sm font-extrabold tracking-widest text-brand-dark uppercase">
            <a
              href="#"
              className="hover:text-brand-blue transition-colors duration-150"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="#"
              className="hover:text-brand-blue transition-colors duration-150"
              onClick={() => setIsOpen(false)}
            >
              How It Works
            </a>
            <a
              href="#"
              className="hover:text-brand-blue transition-colors duration-150"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </a>
            <a
              href="#"
              className="hover:text-brand-blue transition-colors duration-150"
              onClick={() => setIsOpen(false)}
            >
              FAQs
            </a>
            <a
              href="#"
              className="hover:text-brand-blue transition-colors duration-150"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </nav>
  );
}
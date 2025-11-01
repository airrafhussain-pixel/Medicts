import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");

  const handleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? "" : name);
  };

  return (
    <nav className="bg-white shadow rounded-2xl max-w-6xl mx-auto mb-6">
      <div className="flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-600"
        >
          <span className="text-3xl">💙</span> Meditics
        </Link>

        <ul className="hidden md:flex items-center gap-6 font-medium text-gray-700">
          <li className="hover:text-blue-600">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-600">
            <Link to="/about">About</Link>
          </li>
          <li className="hover:text-blue-600">
            <Link to="/services">Services</Link>
          </li>
          <li className="relative">
            <button
              onClick={() => handleDropdown("pages")}
              className="flex items-center gap-1 hover:text-blue-600"
            >
              Pages <ChevronDown size={16} />
            </button>
            {activeDropdown === "pages" && (
              <ul className="absolute mt-2 w-44 rounded bg-white shadow text-sm">
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/team">Team Members</Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/doctor-profile">Doctor Profile</Link>
                </li>
              </ul>
            )}
          </li>
          <li className="hover:text-blue-600">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <button className="hidden md:block rounded-lg bg-lime-400 px-5 py-2 font-semibold text-white hover:bg-lime-500">
          Book Appointment
        </button>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden space-y-4 rounded-b-2xl bg-white px-6 py-4 shadow">
          <Link to="/" className="block hover:text-blue-600">
            Home
          </Link>
          <Link to="/about" className="block hover:text-blue-600">
            About
          </Link>
          <Link to="/services" className="block hover:text-blue-600">
            Services
          </Link>
          <Link to="/team" className="block hover:text-blue-600">
            Team Members
          </Link>
          <Link to="/doctor-profile" className="block hover:text-blue-600">
            Doctor Profile
          </Link>
          <Link to="/contact" className="block hover:text-blue-600">
            Contact
          </Link>
          <button className="w-full rounded-lg bg-lime-200 px-5 py-2 font-semibold text-white hover:bg-lime-200">
            Book Appointment
          </button>
        </div>
      )}
    </nav>
  );
}

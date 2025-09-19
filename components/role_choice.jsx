"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"

export default function RoleLoginDropdown() {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="text-sm text-gray-600 hover:text-gray-900 px-2 py-1 border rounded-md"
      >
        Login ▼
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-50">
          <Link
            href="/login"
            className="block px-4 py-2 text-gray-700 hover:bg-blue-50"
            onClick={() => setOpen(false)}
          >
            Student Login
          </Link>
          <Link
            href="/login"
            className="block px-4 py-2 text-gray-700 hover:bg-green-50"
            onClick={() => setOpen(false)}
          >
            Teacher Login
          </Link>
        </div>
      )}
    </div>
  )
}

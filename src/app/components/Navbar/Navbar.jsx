"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "./Logo";
import NavLink from "../Buttons/NavLink";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/my-bookings", label: "My Bookings" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between h-14 text-white">
        <NavLink href="/" className="flex items-center gap-2 text-xl font-semibold">
          <Logo />
        </NavLink>

        <ul className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <li key={link.href}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/auth/login"
            className="px-4 py-1.5 border border-white/60 rounded-md hover:bg-white hover:text-primary transition"
          >
            Login
          </Link>
          <Link
            href="/auth/register"
            className="px-4 py-1.5 bg-white text-primary rounded-md font-medium hover:opacity-90 transition"
          >
            Register
          </Link>
        </div>

        <button
          onClick={() => setOpen(v => !v)}
          className="md:hidden text-2xl"
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-3 rounded-lg bg-white text-neutral shadow-lg">
          <ul className="flex flex-col divide-y">
            {links.map(link => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex gap-2 p-4">
            <Link
              href="/auth/login"
              className="flex-1 text-center py-2 border rounded-md"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="flex-1 text-center py-2 bg-primary text-white rounded-md"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
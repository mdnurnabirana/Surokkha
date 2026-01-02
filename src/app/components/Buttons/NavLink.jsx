"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children, className = "", onClick }) => {
  const pathname = usePathname();

  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const baseClass = "font-medium transition-colors";
  const activeClass = isActive ? "text-primary" : "hover:text-secondary";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${baseClass} ${activeClass} ${className}`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
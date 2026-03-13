"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TopBar() {
  const pathname = usePathname();

  const navClassName = (isActive: boolean) =>
    isActive
      ? "text-point font-medium"
      : "text-text-gray hover:text-point transition-colors";

  return (
    <header className="bg-background border-b border-thin">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-semibold text-text-dark">
              <span className="text-point">RIDI</span> Proby Connector
            </Link>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/"
              className={navClassName(pathname === "/" || pathname === "/upload")}
            >
              Upload
            </Link>
            <Link
              href="/table"
              className={navClassName(pathname === "/table")}
            >
              Table
            </Link>
            <Link
              href="/report"
              className={navClassName(pathname === "/report")}
            >
              Report
            </Link>
          </nav>

          {/* Profile Icon */}
          <div className="flex-shrink-0">
            <button className="w-8 h-8 rounded-full bg-point text-white flex items-center justify-center hover:opacity-90 transition-opacity">
              <span className="text-sm font-medium">U</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}


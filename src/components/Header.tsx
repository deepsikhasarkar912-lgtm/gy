"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full px-3 py-4 sm:px-4 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-transparent px-3 py-2 shadow-[0_0_30px_rgba(251,191,36,0.08)] backdrop-blur-md sm:px-5 sm:py-2.5 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center">
          <div className="relative flex h-10 w-26 items-center justify-center overflow-visible sm:h-20 sm:w-20 lg:h-25 lg:w-80">
            <Image
              src="/Main%20_logo_01.png"
              alt="Gem Reserve logo"
              width={184}
              height={184}
              className="h-full w-full object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
          {!user && (
            <>
              <Link href="/about" className="transition hover:text-amber-300">
                About
              </Link>
              <Link href="/frameworks" className="transition hover:text-amber-300">
                Frameworks
              </Link>
              <Link href="/faq" className="transition hover:text-amber-300">
                FAQ
              </Link>
              <Link href="/contact" className="transition hover:text-amber-300">
                Contact
              </Link>
            </>
          )}
          {user && (
            <>
              {user.role === "admin" && (
                <Link href="/admin/dashboard" className="transition hover:text-amber-300">
                  Dashboard
                </Link>
              )}
              {user.role === "investor" && (
                <Link href="/investor/dashboard" className="transition hover:text-amber-300">
                  Dashboard
                </Link>
              )}
            </>
          )}
        </nav>

        {/* Right side buttons */}
        <div className="flex items-center gap-3 sm:gap-4">
          {!user ? (
            <>
              {/* Admin Login - Hidden from public view, show only via direct link */}
              <div className="hidden">
                <Link
                  href="/admin/login"
                  className="text-xs text-white/40 hover:text-white/70"
                >
                  Admin
                </Link>
              </div>

              {/* Investor Registration/Login visible to public */}
              <Link
                href="/waitlist"
                className="hidden sm:inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-amber-200 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-black"
              >
                Register Interest
              </Link>
              <Link
                href="/investor/login"
                className="rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-amber-200 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-black sm:px-5 sm:py-2.5 sm:text-[0.7rem] sm:tracking-[0.24em]"
              >
                Investor Login
              </Link>
            </>
          ) : (
            <>
              <span className="hidden sm:inline-block text-xs text-white/60">
                {user.role === "admin" ? "Admin" : "Investor"}
              </span>
              <button
                onClick={logout}
                className="rounded-full border border-rose-400/40 bg-rose-400/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-rose-200 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-400 hover:text-black sm:px-5 sm:py-2.5 sm:text-[0.7rem] sm:tracking-[0.24em]"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile admin login - hidden from investors */}
      <div className="hidden text-center text-xs mt-2">
        <Link href="/admin/login" className="text-white/30 hover:text-white/50">
          Admin Access
        </Link>
      </div>
    </header>
  );
}

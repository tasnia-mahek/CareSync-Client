"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HeartPulse, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Find Specialists", href: "/doctors" },
  { label: "Clinics & Departments", href: "/departments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
];

export function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="relative z-20 border-b border-[#f1e8f0] bg-white">
      <nav
        aria-label="Main navigation"
        className="site-container flex min-h-[76px] items-center justify-between gap-5 py-3"
      >
        <Link
          aria-label="CareSync home"
          className="flex shrink-0 items-center gap-2 text-[1.4rem] font-extrabold tracking-[-0.06em] text-plum"
          href="/"
          onClick={closeMenu}
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-lilac text-plum">
            <HeartPulse aria-hidden="true" size={22} strokeWidth={2.2} />
          </span>
          CareSync
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex size-11 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className="hidden items-center gap-5 lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap text-[0.86rem] font-semibold transition-colors hover:text-plum ${
                  active ? "text-plum" : "text-ink"
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <Link className="button-secondary" href="/login">
            Login
          </Link>
          <Link className="button-primary" href="/register">
            Register
          </Link>
        </div>
      </nav>

      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-t border-line bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <div className="site-container flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                className="rounded-lg px-3 py-3 text-sm font-semibold text-ink hover:bg-lilac hover:text-plum"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-4">
              <Link
                className="button-secondary"
                href="/login"
                onClick={closeMenu}
              >
                Login
              </Link>
              <Link
                className="button-primary"
                href="/register"
                onClick={closeMenu}
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

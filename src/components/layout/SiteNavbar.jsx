"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, HeartPulse, LogOut, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Find Specialists", href: "/doctors" },
  { label: "Clinics & Departments", href: "/departments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
];

function AuthLinks({ closeMenu }) {
  return (
    <>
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
    </>
  );
}

function AccountMenu({ user, closeMenu }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const router = useRouter();
  const role = user.role || "patient";
  const dashboardHref = `/dashboard/${role}`;
  const activityLabel = role === "operator" ? "Schedule Queue" : "My Appointments";
  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  async function handleSignOut() {
    setIsSigningOut(true);

    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error(error.message || "Unable to log out. Please try again.");
        return;
      }

      toast.success("You have been logged out.");
      setIsOpen(false);
      closeMenu();
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to reach CareSync. Check your connection and try again.");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="relative">
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full border border-line bg-white p-1.5 pr-3 text-left hover:border-plum"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {user.image ? (
          <Image
            alt=""
            className="size-9 rounded-full object-cover"
            height={36}
            src={user.image}
            unoptimized
            width={36}
          />
        ) : (
          <span className="flex size-9 items-center justify-center rounded-full bg-lilac text-sm font-bold text-plum">
            {initials || "U"}
          </span>
        )}
        <span className="hidden max-w-36 sm:block">
          <span className="block truncate text-xs font-bold text-ink">
            {user.name}
          </span>
          <span className="mt-0.5 inline-flex rounded-full bg-lilac-soft px-2 py-0.5 text-[0.65rem] font-semibold capitalize text-plum">
            {role}
          </span>
        </span>
        <ChevronDown aria-hidden="true" size={16} />
      </button>

      {isOpen && (
        <div
          aria-label="Account menu"
          className="absolute right-0 top-full z-30 mt-2 w-60 rounded-xl border border-line bg-white p-2 shadow-xl"
          role="menu"
        >
          <div className="border-b border-line px-3 py-2 sm:hidden">
            <p className="truncate text-sm font-bold text-ink">{user.name}</p>
            <p className="mt-1 text-xs capitalize text-muted">{role}</p>
          </div>
          <Link
            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-lilac-soft hover:text-plum"
            href={dashboardHref}
            onClick={() => {
              setIsOpen(false);
              closeMenu();
            }}
            role="menuitem"
          >
            Dashboard
          </Link>
          <Link
            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-lilac-soft hover:text-plum"
            href={dashboardHref}
            onClick={() => {
              setIsOpen(false);
              closeMenu();
            }}
            role="menuitem"
          >
            {activityLabel}
          </Link>
          <Link
            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-lilac-soft hover:text-plum"
            href="/profile"
            onClick={() => {
              setIsOpen(false);
              closeMenu();
            }}
            role="menuitem"
          >
            Profile Settings
          </Link>
          <button
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
            disabled={isSigningOut}
            onClick={handleSignOut}
            role="menuitem"
            type="button"
          >
            <LogOut aria-hidden="true" size={16} />
            {isSigningOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      )}
    </div>
  );
}

export function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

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
          {user ? (
            <AccountMenu closeMenu={closeMenu} user={user} />
          ) : (
            !isPending && <AuthLinks closeMenu={closeMenu} />
          )}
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
            <div className="mt-2 flex items-center justify-center gap-2 border-t border-line pt-4">
              {user ? (
                <AccountMenu closeMenu={closeMenu} user={user} />
              ) : (
                !isPending && <AuthLinks closeMenu={closeMenu} />
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

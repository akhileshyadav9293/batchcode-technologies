
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";

import { siteData } from "@/data/siteData";
import BrandLogo from "@/components/brand/BrandLogo";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { headerLinks } from "./header.constant";
import FestivalManager from "@/components/FestivalManager";

function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

function isRouteActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleRef = useRef(null);
  const pathname = normalizePath(usePathname());

  // Handle header scroll state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close mobile menu using Escape key
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Toggle mobile navigation
  const handleMenuToggle = useCallback(() => {
    setOpen((current) => !current);
  }, []);

  // Close mobile navigation
  const handleMenuClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200 ${scrolled || open
        ? "border-white/10 bg-brand-header/95 shadow-[0_12px_36px_rgba(2,6,23,0.45)] backdrop-blur-md"
        : "border-white/[0.05] bg-brand-header/80"
        }`}
    >
      <FestivalManager location="header" />
      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-[76px] items-center justify-between gap-4"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-xl"
          aria-label={`${siteData.brand} home`}
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <BrandLogo priority />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {headerLinks.map(([label, href]) => {
            const isActive = isRouteActive(pathname, href);

            return (
              <Link
                key={href}
                href={href}
                className={`nav-link whitespace-nowrap rounded-full px-3.5 py-2 ${isActive ? "is-active" : ""
                  }`}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Contact Button */}
        <div className="flex shrink-0 items-center  gap-2.5 lg:gap-3" >
          <Button
            className="hidden! lg:flex! min-h-11! px-5! py-2.5! text-sm shadow-[0_8px_24px_rgba(var(--brand-rgb-primary),0.26)] hover:shadow-[0_10px_28px_rgba(var(--brand-rgb-primary),0.36)]"
            href="/contact"
            aria-label="Let's Talk — start a project enquiry"
          >
            Let&apos;s Talk{" "}
            <MessageCircle size={16} aria-hidden="true" />
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/3 text-white transition hover:border-sky-300/40 hover:bg-white/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            onClick={handleMenuToggle}
            aria-label={
              open ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>

      </nav>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="border-t border-white/10 bg-brand-panel/95 px-5 py-5 backdrop-blur-xl lg:hidden"
      >
        <div className="container-shell flex flex-col gap-1.5 !px-0">
          {headerLinks.map(([label, href]) => {
            const isActive = isRouteActive(pathname, href);

            return (
              <Link
                key={href}
                href={href}
                className={`nav-link flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-base ${isActive ? "is-active" : ""
                  }`}
                aria-current={isActive ? "page" : undefined}
                onClick={handleMenuClose}
              >
                <span>{label}</span>

                {isActive ? (
                  <span
                    className="h-2 w-2 rounded-full bg-sky-300"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}

          {/* Mobile Contact Button */}
          <Button
            className="mt-3 w-full shadow-[0_8px_24px_rgba(var(--brand-rgb-primary),0.26)]"
            href="/contact"
            onClick={handleMenuClose}
            aria-label="Let's Talk — start a project enquiry"
          >
            Let&apos;s Talk{" "}
            <MessageCircle size={16} aria-hidden="true" />
          </Button>
        </div>
      </nav>
    </header>
  );
}

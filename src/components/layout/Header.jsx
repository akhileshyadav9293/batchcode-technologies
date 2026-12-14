'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, X } from 'lucide-react';
import { siteData } from '@/data/siteData';
import BrandLogo from '@/components/brand/BrandLogo';
import Button from '@/components/ui/Button';

const links = [
  ['Services', '/services'],
  ['Work', '/work'],
  ['Process', '/process'],
  ['Pricing', '/pricing'],
  // ['Careers', '/careers'],
  ['Products', '/products'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-brand-header/85 backdrop-blur-xl">
      <nav className="container-shell flex h-19 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${siteData.brand} home`}
        >
          <BrandLogo />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="nav-link"
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button
            className="px-5! py-3! text-sm"
            href="/contact"
            aria-label="Let's Talk"
          >
            Let&apos;s Talk <MessageCircle size={16} aria-hidden="true" />
          </Button>
        </div>

        <button
          className="rounded-xl border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="border-t border-white/10 bg-brand-panel px-6 py-5 lg:hidden"
      >
        <div className="container-shell flex flex-col gap-5">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="nav-link text-base"
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Button
            className="w-full"
            href="/contact"
            onClick={() => setOpen(false)}
            aria-label="Let's Talk"
          >
            Let&apos;s Talk <MessageCircle size={16} aria-hidden="true" />
          </Button>
        </div>
      </nav>
    </header>
  );
}

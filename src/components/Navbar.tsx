"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, ShoppingBag, X } from "@phosphor-icons/react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { useCartStore, cartCount } from "@/lib/cart-store";
import { useMounted } from "@/lib/use-mounted";
import { Button } from "./ui";

const LINKS = [
  { href: "/product", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/science", label: "The Science" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState<string | null>(null);
  const mounted = useMounted();
  const pathname = usePathname();
  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggle);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  const count = mounted ? cartCount(items) : 0;

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 border-b border-white/10 bg-ink transition-shadow duration-300",
        scrolled && "shadow-lg shadow-black/20"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" aria-label="Daily Origins home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "text-sm font-medium transition-colors hover:text-white",
                pathname === link.href ? "text-white" : "text-on-obsidian-soft"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleCart}
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-on-obsidian transition-colors hover:bg-white/10"
          >
            <ShoppingBag size={22} weight="light" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-semibold text-ink">
                {count}
              </span>
            )}
          </button>
          <Button href="/product" className="hidden md:inline-flex" variant="onDark">
            Buy Now
          </Button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-on-obsidian hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-ink px-6 py-4 md:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-3 text-base font-medium text-on-obsidian-soft hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Button href="/product" className="mt-2 w-full" variant="onDark">
            Buy Now
          </Button>
        </nav>
      )}
    </header>
  );
}

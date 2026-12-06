"use client";

import React, { useState, RefObject } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface NavItem {
  name: string;
  href: string;
  hasPanel?: boolean;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasPanel: true },
  { name: "Gallery", href: "/gallery" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

interface NavLinksProps {
  pathname: string;
  servicesOpen: boolean;
  servicesButtonRef: RefObject<HTMLButtonElement | null>;
  onServicesMouseEnter: () => void;
  onServicesMouseLeave: () => void;
  onServicesToggle: () => void;
}

export default function NavLinks({
  pathname,
  servicesOpen,
  servicesButtonRef,
  onServicesMouseEnter,
  onServicesMouseLeave,
  onServicesToggle,
}: NavLinksProps) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") {
      return pathname === "/services" || pathname.startsWith("/services/");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <ul
      onMouseLeave={() => setHoveredHref(null)}
      className="hidden lg:flex items-center space-x-5 xl:space-x-7"
    >
      {PRIMARY_NAV_ITEMS.map((item) => {
        const active = isRouteActive(item.href);
        const showIndicator = hoveredHref ? hoveredHref === item.href : active;

        if (item.hasPanel) {
          return (
            <li
              key={item.name}
              className="relative flex items-center"
              onMouseEnter={() => {
                setHoveredHref(item.href);
                onServicesMouseEnter();
              }}
              onMouseLeave={onServicesMouseLeave}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-mega-panel"
                onClick={onServicesToggle}
                className={`relative py-2 inline-flex items-center space-x-1.5 text-[12.5px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory rounded-sm ${
                  active || servicesOpen
                    ? "text-forest-deep font-semibold"
                    : "text-deep-charcoal/80 hover:text-forest-deep"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-warm-gold shrink-0"
                  />
                )}
                <span>{item.name}</span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.75}
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-forest-deep" : "opacity-70"
                  }`}
                />
                {showIndicator && (
                  <motion.span
                    layoutId="nav-gold-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-warm-gold"
                  />
                )}
              </button>
            </li>
          );
        }

        return (
          <li
            key={item.name}
            onMouseEnter={() => setHoveredHref(item.href)}
            className="relative flex items-center"
          >
            <Link
              href={item.href}
              className={`relative py-2 inline-flex items-center space-x-1.5 text-[12.5px] uppercase tracking-[0.14em] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:ring-offset-ivory rounded-sm ${
                active
                  ? "text-forest-deep font-semibold"
                  : "text-deep-charcoal/80 hover:text-forest-deep"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="w-1 h-1 rounded-full bg-warm-gold shrink-0"
                />
              )}
              <span>{item.name}</span>
              {showIndicator && (
                <motion.span
                  layoutId="nav-gold-indicator"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-warm-gold"
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";

const NAV_LINKS = [
    { href: "#profile", label: "Profile" },
    { href: "#stats", label: "Statistics" },
    { href: "#highlights", label: "Highlights" },
    { href: "#teams", label: "Teams" },
    { href: "#gallery", label: "Gallery" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
];

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const syncScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", syncScroll, { passive: true });
        syncScroll();
        return () => window.removeEventListener("scroll", syncScroll);
    }, []);

    useEffect(() => {
        document.body.classList.toggle("nav-open", menuOpen);
        return () => document.body.classList.remove("nav-open");
    }, [menuOpen]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        const mediaQuery = window.matchMedia("(min-width: 64rem)");
        const onChange = () => setMenuOpen(false);

        document.addEventListener("keydown", onKeyDown);
        mediaQuery.addEventListener("change", onChange);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            mediaQuery.removeEventListener("change", onChange);
        };
    }, []);

    return (
        <header className="site-header" data-header="" data-scrolled={scrolled ? "" : undefined}>
            <div className="container header-row">
                <Link className="brand" href="/" aria-label="Alex Mercer home">
                    <span className="brand-number">7</span>
                    <span>Landon Reis</span>
                </Link>

                <nav className="site-nav" id="site-nav" aria-label="Main" data-open={String(menuOpen)}>
                    <ul>
                        {NAV_LINKS.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} onClick={() => setMenuOpen(false)}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Link className="button button-secondary button-small header-cta" href="#contact">
                    Contact
                </Link>

                <button
                    className="menu-toggle"
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls="site-nav"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    <svg
                        className="icon-open"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                    <svg
                        className="icon-close"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            </div>
        </header>
    );
}

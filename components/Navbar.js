"use client";

import Image from "next/image";
import logo from "../app/weblogo.png";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import { usePathname } from "next/navigation";

export default function Navbar() {

    const [megaOpen, setMegaOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const megaRef = useRef(null);
    const pathname = usePathname();

    useEffect(() => {
        function handleClickOutside(e) {
            if (megaRef.current && !megaRef.current.contains(e.target)) {
                setMegaOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        setMegaOpen(false);
        setMobileOpen(false);
        setMobileServicesOpen(false);
    }, [pathname]);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    const isActive = (path) => pathname === path;
    const isServiceActive = pathname.startsWith("/Services");

    const serviceLinks = [
        { href: "/Services/seo-company-in-chennai", label: "SEO" },
        { href: "/Services/social-media-marketing-agency-chennai", label: "Social Media Marketing" },
        { href: "/Services/google-ads-agency-chennai", label: "PPC Ads" },
        { href: "/Services/personal-branding-agency-chennai", label: "Personal Branding" },
        { href: "/Services/graphic-design-company-chennai", label: "Graphic Design & Video Editing" },
        { href: "/Services/video-production-company-chennai", label: "Video Production" },
        { href: "/Services/web-design-company-chennai", label: "Web Design & Development" },
        { href: "/Services/healthcare-seo-services-chennai", label: "Healthcare SEO" },
        { href: "/Services/healthcare-social-media-marketing-chennai", label: "Healthcare Social Media Marketing" },
        { href: "/Services/healthcare-ppc-services-chennai", label: "Healthcare PPC Advertising" },
        { href: "/Services/healthcare-video-editing-services-chennai", label: "Healthcare Video Editing" },
        { href: "/Services/healthcare-video-production-company-chennai", label: "Healthcare Video Production" },
        { href: "/Services/doctor-personal-branding-chennai", label: "Doctor Personal Branding" },
        { href: "/Services/healthcare-website-development-chennai", label: "Healthcare Website Development" },

    ];

    return (
        <header className="navbar">
            <div className="container nav-wrapper pt-2 pb-2">

                {/* LOGO */}
                <Link href="/" className="logo-text">
                    <Image src={logo} alt="logo" className="logo" />
                </Link>

                {/* DESKTOP NAV */}
                <nav className="nav-menu">
                    <Link href="/" className={isActive("/") ? "active" : ""}>Home</Link>
                    <Link href="/about-us" className={isActive("/about-us") ? "active" : ""}>Who We Are</Link>

                    {/* MEGA MENU */}
                    <div className="mega-parent" ref={megaRef}>
                        <span
                            className={`menu-link ${isServiceActive ? "active" : ""}`}
                            onClick={() => setMegaOpen(!megaOpen)}
                        >
                            <Link href="/Singleservice">Services </Link>
                            <IoIosArrowDown />
                        </span>

                        {megaOpen && (
                            <div className="mega-menu">
                                {/* <div className="mega-left">
                                    <span className="badge">NEW</span>
                                    <h3>Digital Growth Services</h3>
                                    <p>400+ campaigns, ROI-driven strategies, and scalable growth solutions.</p>
                                   <Link href={"/Singleservice"}> <button>Explore Single Service →</button></Link>
                                </div> */}
                                <div className="mega-right">
                                    <div>
                                        <ul>
                                            {serviceLinks.slice(0, 5).map(({ href, label }) => (
                                                <li key={href}>
                                                    <Link href={href} className={pathname === href ? "active" : ""}>{label}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <ul>
                                            {serviceLinks.slice(5, 9).map(({ href, label }) => (
                                                <li key={href}>
                                                    <Link href={href} className={pathname === href ? "active" : ""}>{label}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <ul>
                                            {serviceLinks.slice(9).map(({ href, label }) => (
                                                <li key={href}>
                                                    <Link href={href} className={pathname === href ? "active" : ""}>{label}</Link>
                                                </li>
                                            ))}


                                         </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <Link href="/case-studies" className={isActive("/case-studies") ? "active" : ""}>Case Studies</Link>
                    <Link href="/Portfolio" className={isActive("/Portfolio") ? "active" : ""}>Portfolio</Link>
                    <Link href="/Blogpage" className={isActive("/Blogpage") ? "active" : ""}>Blog</Link>



                    <Link href="/Contact" className={isActive("/Contact") ? "active" : ""}>Contact Us</Link>
                </nav>

                {/* RIGHT SIDE: CTA + Hamburger */}
                <div className="nav-right">
                    <button className="btn">
                        <Link href="/Contact">Get Started</Link>
                    </button>

                    {/* HAMBURGER BUTTON */}
                    <button
                        className="hamburger-btn"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <RiCloseLine size={28} /> : <RiMenu3Line size={28} />}
                    </button>
                </div>
            </div>

            {/* MOBILE MENU OVERLAY */}
            {mobileOpen && (
                <div className="mobile-menu">
                    {/* ✕ Close button inside the overlay */}
                    <button
                        className="mobile-close-btn"
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close menu"
                    >
                        <RiCloseLine size={32} />
                    </button>
                    <nav className="mobile-nav">
                        <Link href="/" className={isActive("/") ? "active" : ""}>Home</Link>
                        <Link href="/about-us" className={isActive("/about-us") ? "active" : ""}>Who We Are</Link>
                        {/* MOBILE SERVICES ACCORDION */}
                        <div className="mobile-services-accordion">
                            <button
                                className={`mobile-services-toggle ${isServiceActive ? "active" : ""}`}
                                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            >
                                Services
                                <IoIosArrowDown
                                    style={{
                                        transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                                        transition: "transform 0.3s ease"
                                    }}
                                />
                            </button>

                            {mobileServicesOpen && (
                                <div className="mobile-services-list">
                                    {serviceLinks.map(({ href, label }) => (
                                        <Link
                                            key={href}
                                            href={href}
                                            className={pathname === href ? "active" : ""}
                                        >
                                            {label}
                                        </Link>
                                    ))}
                                   
                                </div>
                            )}
                        </div>

                        <Link href="/case-studies" className={isActive("/case-studies") ? "active" : ""}>Case Studies</Link>
                        <Link href="/portfolio" className={isActive("/portfolio") ? "active" : ""}>Portfolio</Link>
                        <Link href="/Blogpage" className={isActive("/Blogpage") ? "active" : ""}>Blog</Link>

                        <Link href="/Contact" className={isActive("/Contact") ? "active" : ""}>Contact Us</Link>

                        <button className="btn mobile-cta">Get Started</button>
                    </nav>
                </div>
            )}
        </header>
    );
}
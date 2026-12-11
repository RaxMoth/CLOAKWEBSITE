import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { APP_CONFIG } from "../config/app";
import { DASHBOARD_PATHS, isDashboardAvailable } from "../config/dashboard";
import { TickitLogo } from "./TickitUI";

// The selected link sits in a pale teal pill, like the tabs of the app's
// bottom navigation.
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 font-extrabold transition focus-visible:outline-cream ${
        isActive
            ? "bg-teal-light text-navy-deep"
            : "text-cream/90 hover:bg-white/15 hover:text-cream"
    }`;

const StageMarker: React.FC = () => (
    <>
        <span className="h-2 w-2 rounded-full bg-amber-dark"></span>
        {APP_CONFIG.stage}
    </>
);

const Header: React.FC = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Local development only; the public site has no dashboard to link to.
    const navigation = isDashboardAvailable()
        ? [
              ...APP_CONFIG.navigation,
              { label: "Dashboard", href: DASHBOARD_PATHS.overview },
          ]
        : APP_CONFIG.navigation;

    return (
        <header className="sticky top-0 z-50 bg-gradient-to-r from-navy-deep to-navy text-cream">
            <div className="mx-auto max-w-7xl px-6 py-3 sm:px-12 lg:px-20">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        to="/"
                        aria-label={`${APP_CONFIG.name} home`}
                        className="flex items-center transition hover:opacity-90 focus-visible:outline-cream"
                    >
                        <TickitLogo on="navy" />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Main"
                        className="hidden items-center gap-1 md:flex"
                    >
                        {navigation.map((item) => (
                            <NavLink
                                key={item.href}
                                to={item.href}
                                end={item.href === "/"}
                                className={navLinkClass}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                        <Link
                            to="/status"
                            className="chip ml-3 bg-amber-light text-amber-ink transition hover:bg-cream focus-visible:outline-cream"
                        >
                            <StageMarker />
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25 focus-visible:outline-cream md:hidden"
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <nav
                        aria-label="Main"
                        className="mt-3 flex flex-col items-start gap-2 pb-4 md:hidden"
                    >
                        {navigation.map((item) => (
                            <NavLink
                                key={item.href}
                                to={item.href}
                                end={item.href === "/"}
                                onClick={() => setMobileMenuOpen(false)}
                                className={navLinkClass}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                        <p className="chip ml-1 mt-1 bg-amber-light text-amber-ink">
                            <StageMarker />
                        </p>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;

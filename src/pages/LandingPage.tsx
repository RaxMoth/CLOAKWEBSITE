import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LayoutGrid, QrCode, ScanLine, Users } from "lucide-react";
import PageHero from "../components/PageHero";
import PhoneFrame from "../components/PhoneFrame";
import { Chip, IconBlob, SectionHeading } from "../components/TickitUI";
import { APP_CONFIG, APP_SCREENSHOTS } from "../config/app";

const capabilities = [
    {
        icon: LayoutGrid,
        tone: "teal" as const,
        title: "Services with slots, or unlimited",
        description:
            "Set up a service such as a wardrobe or bag storage and say how many numbered slots it has, or make it unlimited. Add a description, a location, event dates and a price.",
    },
    {
        icon: QrCode,
        tone: "navy" as const,
        title: "One-tap QR tickets",
        description:
            "Issuing a ticket takes the next free number and shows a signed QR code together with that number.",
    },
    {
        icon: ScanLine,
        tone: "sand" as const,
        title: "Scan, then release",
        description:
            "Staff scan the ticket. The server checks its signature and shows the ticket's number and state. Releasing the ticket frees the slot for the next customer. A ticket can also be cancelled.",
    },
    {
        icon: Users,
        tone: "teal" as const,
        title: "Staff accounts and analytics",
        description:
            "The owner adds staff and decides who may see the analytics and who may cancel or remove tickets. Every ticket records who issued it and who released it.",
    },
];

const glance = [
    { value: "0 paper slips", label: "The ticket is a QR code" },
    { value: "1 number", label: "Per ticket, reused after release" },
    { value: "HMAC-SHA256", label: "Signature on every QR code" },
    { value: "iPhone", label: "Where the test build runs today" },
];

const steps = [
    {
        title: "Set up a service",
        description:
            "Sign in as a business, name a service and choose its number of slots.",
    },
    {
        title: "Issue a ticket",
        description:
            "Tap the service. The next free number is taken and a QR ticket appears.",
    },
    {
        title: "Scan and release",
        description:
            "At pickup the ticket is scanned and checked, and releasing it frees the slot.",
    },
];

const backend = [
    "Go with the Fiber v2 framework",
    "PostgreSQL 16 through pgx v5",
    "JWT sign-in for owners and their staff",
    "HMAC-SHA256 signed QR payloads",
];

const mobile = [
    "Flutter, one codebase for iPhone and Android",
    "flutter_bloc for state, wired up with Riverpod",
    "go_router for navigation by role",
    "mobile_scanner and qr_flutter for QR codes",
];

const LandingPage: React.FC = () => {
    return (
        <div>
            <PageHero
                eyebrow={
                    <Chip tone="amber">
                        <span className="h-2 w-2 rounded-full bg-amber-dark"></span>
                        {APP_CONFIG.stage} with staff · not publicly released yet
                    </Chip>
                }
                title={
                    <>
                        QR tickets instead of{" "}
                        <span className="text-teal">paper slips</span>
                    </>
                }
                subtitle="tickit is a digital claim ticket for anything a customer hands over and comes back for. Staff issue a signed QR ticket in one tap, and at pickup they scan it and hand the item back. Today it runs a wardrobe or a bag storage. Tailors, dry cleaners, repair shops and luggage rooms are coming."
                aside={
                    <PhoneFrame
                        {...APP_SCREENSHOTS.ticketQr}
                        caption="From an earlier build, before the new design: a ticket for slot 4"
                        eager
                        onNavy
                    />
                }
            >
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Link to="/about" className="btn-on-navy">
                        See how it works
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                    <Link to="/status" className="btn-ghost-on-navy">
                        What works today
                    </Link>
                </div>
            </PageHero>

            {/* At a glance */}
            <section className="mx-auto max-w-7xl px-6 py-10 sm:px-12 lg:px-20">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
                    {glance.map((item) => (
                        <div key={item.value} className="card p-5 sm:p-6">
                            <p className="mb-1 font-display text-xl font-semibold text-navy sm:text-2xl">
                                {item.value}
                            </p>
                            <p className="text-sm text-ink-soft">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* What it does today */}
            <section className="mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-16 lg:px-20">
                <SectionHeading
                    align="center"
                    title="What tickit does today"
                    intro={
                        <>
                            Four things, all in the current test build. The
                            full list is on the{" "}
                            <Link to="/status" className="link">
                                status page
                            </Link>
                            .
                        </>
                    }
                    className="mb-12"
                />
                <div className="grid gap-6 sm:grid-cols-2">
                    {capabilities.map((item) => (
                        <div
                            key={item.title}
                            className="card flex gap-5 p-6 sm:p-8"
                        >
                            <IconBlob icon={item.icon} tone={item.tone} />
                            <div>
                                <h3 className="mb-2 text-xl sm:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="leading-relaxed text-ink-soft">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Screens */}
            <section className="mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-16 lg:px-20">
                <SectionHeading
                    align="center"
                    title="Screens from an earlier build"
                    intro="Taken in November 2026 with demo data, before the app was renamed tickit and changed from green to navy and teal. The steps are the same; the look is not. New screens will follow."
                    className="mb-12"
                />
                <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
                    <PhoneFrame {...APP_SCREENSHOTS.welcome} />
                    <PhoneFrame {...APP_SCREENSHOTS.dashboard} />
                    <PhoneFrame {...APP_SCREENSHOTS.ticketQr} />
                    <PhoneFrame {...APP_SCREENSHOTS.guestTickets} />
                </div>
            </section>

            {/* How it works, short */}
            <section className="mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-16 lg:px-20">
                <SectionHeading
                    align="center"
                    title="Three steps at the counter"
                    className="mb-12"
                />
                <ol className="grid gap-6 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <li key={step.title} className="card p-6 sm:p-8">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-xl font-semibold text-cream">
                                {index + 1}
                            </div>
                            <h3 className="mb-2 text-xl">{step.title}</h3>
                            <p className="leading-relaxed text-ink-soft">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>
                <p className="mt-10 text-center">
                    <Link to="/about" className="link">
                        The full walkthrough, with screens
                    </Link>
                </p>
            </section>

            {/* Tech Stack */}
            <section className="mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-16 lg:px-20">
                <SectionHeading
                    align="center"
                    title="What it is built with"
                    className="mb-12"
                />
                <div className="grid gap-6 md:grid-cols-2">
                    {[
                        { title: "Backend", lines: backend, dot: "bg-navy" },
                        {
                            title: "Mobile app",
                            lines: mobile,
                            dot: "bg-teal",
                        },
                    ].map((group) => (
                        <div key={group.title} className="card p-6 sm:p-8">
                            <h3 className="mb-5 text-2xl">{group.title}</h3>
                            <ul className="space-y-3">
                                {group.lines.map((line) => (
                                    <li
                                        key={line}
                                        className="flex items-center gap-3 text-ink-soft"
                                    >
                                        <span
                                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${group.dot}`}
                                        ></span>
                                        {line}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Status note */}
            <section className="mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-16 lg:px-20">
                <div className="rounded-panel bg-teal-light p-8 text-center sm:p-12">
                    <h2 className="mb-4 text-3xl text-navy sm:text-4xl">
                        tickit is still being tested
                    </h2>
                    <p className="mx-auto mb-8 max-w-2xl text-lg text-ink">
                        There is no public release and no pricing yet. The
                        status page lists what works, what is being built
                        and what is missing.
                    </p>
                    <Link to="/status" className="btn-primary">
                        See the project status
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;

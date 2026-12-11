import React from "react";
import {
    Shield,
    Database,
    Users,
    Smartphone,
    BarChart3,
    Lock,
    KeyRound,
    Repeat,
    FileCheck,
    ServerCog,
    Gauge,
} from "lucide-react";
import PageHero from "../components/PageHero";
import { IconBlob, SectionHeading } from "../components/TickitUI";

const features = [
    {
        icon: Shield,
        tone: "teal" as const,
        title: "HMAC-SHA256 signed QR codes",
        description:
            "Every ticket's QR code carries a signature computed with a secret key that is unique to the business. The server recomputes the signature on every scan, so an edited or invented code is rejected. The key never leaves the server.",
        tech: "HMAC-SHA256, base64url-encoded JSON payload",
    },
    {
        icon: KeyRound,
        tone: "navy" as const,
        title: "Passwords and sign-in",
        description:
            "Owners and staff sign in with an email address and a password, and passwords are stored only as bcrypt hashes. Signing in returns a token that is valid for 24 hours. Every protected endpoint checks the token and the role. Sign-in for customers by emailed code is written but switched off in practice: no mail service is set up yet.",
        tech: "bcrypt, JWT (HS256), role middleware",
    },
    {
        icon: Database,
        tone: "teal" as const,
        title: "Row-level locking for slots",
        description:
            "Issuing a ticket claims the next free slot inside a database transaction that locks the row. Two tickets issued at the same moment never get the same slot.",
        tech: "PostgreSQL SELECT ... FOR UPDATE SKIP LOCKED",
    },
    {
        icon: Repeat,
        tone: "sand" as const,
        title: "A ticket and its slot change together",
        description:
            "Claiming a slot and saving its ticket happen in one transaction, and so do releasing or cancelling a ticket and freeing its slot. A ticket can only be released once, and the database itself refuses a second active ticket for the same slot.",
        tech: "Transactions, unique partial index",
    },
    {
        icon: Users,
        tone: "navy" as const,
        title: "Staff accounts with their own rights",
        description:
            "The owner adds staff accounts. Staff issue, scan and release tickets; seeing the analytics and cancelling or removing tickets are rights the owner gives per person. A business only ever reaches its own services and tickets, and a QR code issued by another business is refused.",
        tech: "Ownership and permission checks on every request",
    },
    {
        icon: Gauge,
        tone: "teal" as const,
        title: "Rate limits and security headers",
        description:
            "Requests to the API are rate limited, sign-in and registration more tightly, and repeated failed sign-ins for one account are blocked for a while. Responses carry standard security headers.",
        tech: "Fiber limiter and helmet middleware",
    },
    {
        icon: Smartphone,
        tone: "sand" as const,
        title: "One Flutter app",
        description:
            "Owners and staff get their services, ticket issuing with a QR code, a camera scanner and analytics. The app runs on iPhone today, as a TestFlight build for staff; the Android build has not been tested.",
        tech: "Flutter, flutter_bloc, Riverpod, go_router, mobile_scanner, qr_flutter",
    },
    {
        icon: BarChart3,
        tone: "navy" as const,
        title: "Occupancy and analytics",
        description:
            "The backend reports how full each service is now and statistics across all of a business's services. Each ticket records who issued it and who released it.",
        tech: "GET /api/v1/services/:id/stats, GET /api/v1/stats",
    },
];

const layers = [
    {
        title: "API layer (Go, Fiber)",
        summary: "REST endpoints under /api/v1 with token and role middleware",
        points: [
            "POST /auth/business/register, /auth/business/login, /auth/customer/code, /auth/customer/verify",
            "POST and GET /services; GET, PATCH and DELETE /services/:id; POST /services/:id/restore; GET /services/:id/stats",
            "POST /tickets/checkin, /tickets/scan, /tickets/:id/release, /tickets/:id/cancel; DELETE /tickets/:id",
            "POST and GET /staff; PATCH and DELETE /staff/:id",
            "GET /me, PATCH /me/password, GET /stats, GET /customers/:id/tickets",
        ],
    },
    {
        title: "Business logic layer (use cases)",
        summary: "The rules live here, separate from HTTP and SQL",
        points: [
            "Accounts: registration, sign-in, tokens, staff and their rights",
            "Services: creating, changing, archiving and restoring services and their slots",
            "Tickets: check-in, QR signing, scan verification, release, cancel",
            "Statistics: occupancy and tickets per day",
        ],
    },
    {
        title: "Data access layer (repositories)",
        summary: "Repositories keep the SQL in one place",
        points: [
            "Business and staff accounts, and each business's signing key",
            "Customer accounts and their login codes",
            "Services and their slots, with row-level locking",
            "Issued tickets, their status and the statistics read from them",
        ],
    },
    {
        title: "Database (PostgreSQL 16)",
        summary: "Tables linked by foreign keys",
        points: [
            "Businesses, staff, customers, services, slots and tickets",
            "Uniqueness rules for account emails, active tickets per slot and QR signatures",
            "Indexes on the columns used for lookups",
            "Connection pooling with pgxpool",
        ],
    },
];

const principles = [
    {
        icon: ServerCog,
        tone: "navy" as const,
        title: "The server decides",
        description:
            "A QR code is always re-verified on the server before anything happens. Signing keys never leave the server, so the app cannot mint or alter tickets.",
    },
    {
        icon: Lock,
        tone: "teal" as const,
        title: "Every service and ticket request is checked",
        description:
            "Service and ticket endpoints require a valid token. Role checks run in middleware, and a business can only act on its own services and tickets.",
    },
    {
        icon: FileCheck,
        tone: "sand" as const,
        title: "Tamper-evident tickets",
        description:
            "The signature covers the ticket ID, service, business, slot number and issue time. Changing any of them makes the ticket invalid.",
    },
    {
        icon: Database,
        tone: "teal" as const,
        title: "Parameterised queries",
        description:
            "All SQL is sent with bound parameters, so values from requests are never pasted into query text.",
    },
];

const Features: React.FC = () => {
    return (
        <div>
            <PageHero
                title={
                    <>
                        Under the <span className="text-teal">hood</span>
                    </>
                }
                subtitle="What the current build of tickit actually does and how. No benchmarks or guarantees here: nothing has been measured under load yet."
            />

            {/* Features Grid */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <div className="grid gap-6 md:grid-cols-2">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="card flex flex-col p-6 sm:p-8"
                        >
                            <IconBlob
                                icon={feature.icon}
                                tone={feature.tone}
                                className="mb-5"
                            />
                            <h3 className="mb-3 text-2xl">{feature.title}</h3>
                            <p className="mb-5 leading-relaxed text-ink-soft">
                                {feature.description}
                            </p>
                            <div className="mt-auto rounded-field bg-sand px-4 py-3">
                                <p className="mb-0.5 text-xs font-extrabold text-navy">
                                    Built with
                                </p>
                                <p className="break-words text-sm text-ink-soft">
                                    {feature.tech}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Architecture Overview */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <SectionHeading
                    align="center"
                    title="System architecture"
                    className="mb-12"
                />
                <ol className="space-y-5">
                    {layers.map((layer, index) => (
                        <li key={layer.title} className="card p-6 sm:p-8">
                            <div className="mb-5 flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl font-semibold text-cream">
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className="text-xl sm:text-2xl">
                                        {layer.title}
                                    </h3>
                                    <p className="text-ink-soft">
                                        {layer.summary}
                                    </p>
                                </div>
                            </div>
                            <ul className="space-y-2 text-ink-soft sm:ml-16">
                                {layer.points.map((point) => (
                                    <li
                                        key={point}
                                        className="flex gap-3 break-words"
                                    >
                                        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal"></span>
                                        <span className="min-w-0">
                                            {point}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>
            </section>

            {/* Security Principles */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-16 lg:px-20">
                <SectionHeading
                    align="center"
                    title="How tickets stay trustworthy"
                    className="mb-12"
                />
                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                    {principles.map((principle) => (
                        <div
                            key={principle.title}
                            className="card p-6 sm:p-8"
                        >
                            <IconBlob
                                icon={principle.icon}
                                tone={principle.tone}
                                className="mb-5"
                            />
                            <h3 className="mb-3 text-xl">
                                {principle.title}
                            </h3>
                            <p className="leading-relaxed text-ink-soft">
                                {principle.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Features;

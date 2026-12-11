import React from "react";
import { Link } from "react-router-dom";
import {
    KeyRound,
    Luggage,
    Scissors,
    ScrollText,
    Shirt,
    Sparkles,
    User,
    Wrench,
} from "lucide-react";
import PageHero from "../components/PageHero";
import PhoneFrame from "../components/PhoneFrame";
import {
    Chip,
    IconBlob,
    SectionHeading,
    TicketCard,
} from "../components/TickitUI";
import { Squiggle } from "../components/Waves";
import { APP_SCREENSHOTS } from "../config/app";

const businessSteps = [
    {
        title: "Sign in as a business",
        description:
            "The owner signs in with the business's email address and password. Staff sign in with accounts the owner has made for them.",
    },
    {
        title: "Create a service",
        description:
            "Give the service a name, for example Main Wardrobe, and set its number of slots, or make it unlimited. tickit creates one numbered slot for each. A description, a location, event dates and a price are optional.",
    },
    {
        title: "Issue a ticket",
        description:
            "Open a service and issue a ticket. The next free number is taken and the screen shows the QR code, the number and the ticket ID.",
    },
    {
        title: "Scan the ticket at pickup",
        description:
            "The ticket's QR code is sent to the server, which checks its signature and that it belongs to your business, then answers with the number and whether the ticket is still active.",
    },
    {
        title: "Release it",
        description:
            "Releasing an active ticket hands the item back and frees its slot, so the next ticket can use it again. A ticket can only be released once. A ticket issued by mistake can be cancelled instead.",
    },
];

const places = [
    {
        icon: Shirt,
        title: "Wardrobe",
        detail: "Coats and bags at a club, a theatre or an event.",
        today: true,
    },
    {
        icon: Scissors,
        title: "Tailor",
        detail: "The pickup slip for a suit or a dress left for alterations.",
        today: false,
    },
    {
        icon: Sparkles,
        title: "Dry cleaning",
        detail: "The receipt for clothes left to be cleaned.",
        today: false,
    },
    {
        icon: Wrench,
        title: "Repairs",
        detail: "Shoes, a watch, a phone or a bike left to be fixed.",
        today: false,
    },
    {
        icon: Luggage,
        title: "Luggage",
        detail: "Suitcases left at a hotel or a station.",
        today: false,
    },
];

const payloadFields = [
    { name: "Ticket ID", detail: "Unique for every ticket" },
    { name: "Service", detail: "Which service the ticket belongs to" },
    { name: "Business", detail: "Which business issued it" },
    { name: "Number", detail: "The slot the ticket occupies" },
    { name: "Issue time", detail: "When the ticket was created" },
    {
        name: "Signature",
        detail: "HMAC-SHA256 over all of the above, made with the business's key",
    },
];

const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="max-w-3xl rounded-card bg-amber-light p-5 font-semibold text-amber-ink">
        {children}
    </p>
);

const About: React.FC = () => {
    return (
        <div>
            <PageHero
                title={
                    <>
                        How <span className="text-teal">tickit</span> works
                    </>
                }
                subtitle="tickit is a digital claim ticket for any business that takes something in and hands it back. The customer leaves an item, staff issue a ticket, and the ticket is what gets the item back. No paper slip is involved."
            />

            {/* Why */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="card p-6 sm:p-8">
                        <IconBlob
                            icon={ScrollText}
                            tone="terracotta"
                            className="mb-5"
                        />
                        <h2 className="mb-3 text-2xl sm:text-3xl">
                            The paper slip
                        </h2>
                        <p className="text-lg leading-relaxed text-ink-soft">
                            A numbered paper slip gets lost, torn or mixed up,
                            and the number on it proves nothing: anyone can
                            write the same number on another slip.
                        </p>
                    </div>
                    <div className="card p-6 sm:p-8">
                        <IconBlob icon={KeyRound} className="mb-5" />
                        <h2 className="mb-3 text-2xl sm:text-3xl">
                            The signed ticket
                        </h2>
                        <p className="text-lg leading-relaxed text-ink-soft">
                            tickit replaces the slip with a QR code that the
                            server has signed. The server can check
                            that it issued the ticket and that nothing in it
                            was changed, instead of trusting a number.
                        </p>
                    </div>
                </div>
            </section>

            {/* Where it fits */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <SectionHeading
                    title="Wherever a slip is handed out"
                    intro="The current test build handles the wardrobe. The other kinds of service are being built now: they add a note, a due date, a ready-for-pickup state and a price to the ticket."
                    className="mb-10"
                />
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                    {places.map((place) => (
                        <li key={place.title} className="card p-5">
                            <IconBlob
                                icon={place.icon}
                                tone={place.today ? "teal" : "sand"}
                                size="sm"
                                className="mb-4"
                            />
                            <h3 className="mb-1 text-lg">{place.title}</h3>
                            <p className="mb-3 text-ink-soft">
                                {place.detail}
                            </p>
                            <Chip tone={place.today ? "teal" : "amber"}>
                                {place.today ? "Works today" : "Coming"}
                            </Chip>
                        </li>
                    ))}
                </ul>
            </section>

            {/* For a business */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <SectionHeading
                    title="For a business and its staff"
                    className="mb-10"
                />
                <div className="grid items-start gap-12 lg:grid-cols-3">
                    <ol className="space-y-5 lg:col-span-2">
                        {businessSteps.map((step, index) => (
                            <li
                                key={step.title}
                                className="card flex gap-5 p-5 sm:p-6"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl font-semibold text-cream">
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className="mb-1 text-xl sm:text-2xl">
                                        {step.title}
                                    </h3>
                                    <p className="text-lg leading-relaxed text-ink-soft">
                                        {step.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="grid grid-cols-2 gap-4 sm:gap-6">
                        <PhoneFrame {...APP_SCREENSHOTS.dashboard} />
                        <PhoneFrame {...APP_SCREENSHOTS.ticketQr} />
                    </div>
                </div>
                <div className="mt-8">
                    <Note>
                        The screens beside the steps are from an earlier
                        build, before the app was renamed tickit and changed
                        from green to navy and teal. What works today is on
                        the{" "}
                        <Link
                            to="/status"
                            className="font-extrabold underline decoration-2 underline-offset-4"
                        >
                            status page
                        </Link>
                        .
                    </Note>
                </div>
            </section>

            {/* For customers */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <SectionHeading title="For customers" className="mb-10" />
                <div className="grid items-start gap-12 lg:grid-cols-3">
                    <div className="space-y-5 lg:col-span-2">
                        <div className="card flex gap-5 p-6 sm:p-8">
                            <IconBlob icon={User} tone="sand" />
                            <div>
                                <h3 className="mb-2 text-xl sm:text-2xl">
                                    Not open yet
                                </h3>
                                <p className="text-lg leading-relaxed text-ink-soft">
                                    The plan is that a customer signs in with
                                    a code sent by email, without a password,
                                    and sees their own tickets. The accounts
                                    exist in the code, but no mail service is
                                    set up, so customers cannot sign in and
                                    cannot receive tickets yet.
                                </p>
                            </div>
                        </div>
                        <Note>
                            Today tickit is used by the business and its
                            staff only. The screen beside this note is the
                            customer's ticket list from an earlier build.
                        </Note>
                    </div>
                    <PhoneFrame {...APP_SCREENSHOTS.guestTickets} />
                </div>
            </section>

            {/* What is in a ticket */}
            <section className="mx-auto max-w-7xl px-6 py-12 sm:px-12 sm:py-14 lg:px-20">
                <SectionHeading
                    title="What is inside a ticket"
                    intro="The QR code is not just a number. Next to a format version it holds these fields, and the last one is why an edited or invented ticket fails: each business has its own secret key, the key never leaves the server, and changing any field breaks the signature."
                    className="mb-10"
                />
                <TicketCard className="max-w-3xl">
                    <dl>
                        {payloadFields.map((field, index) => (
                            <div key={field.name}>
                                {index > 0 && (
                                    <div className="my-3 overflow-hidden">
                                        <Squiggle width={720} color="#DDD3C1" />
                                    </div>
                                )}
                                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                                    <dt className="w-36 shrink-0 font-display text-lg font-semibold text-navy">
                                        {field.name}
                                    </dt>
                                    <dd className="text-ink-soft">
                                        {field.detail}
                                    </dd>
                                </div>
                            </div>
                        ))}
                    </dl>
                </TicketCard>
                <p className="mt-10">
                    <Link to="/features" className="link">
                        More technical detail
                    </Link>
                </p>
            </section>
        </div>
    );
};

export default About;

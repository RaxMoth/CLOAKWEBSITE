/**
 * Project status
 *
 * The single list of what tickit can and cannot do right now. The Status page
 * renders it and the landing page links to it. Keep it in step with
 * tickit-app and tickit-backend: an item moves to `working` only once it has been
 * seen working end to end.
 */

export interface StatusItem {
    title: string;
    detail: string;
}

export interface StatusGroup {
    id: "working" | "partial" | "missing";
    title: string;
    summary: string;
    items: StatusItem[];
}

export const STATUS_GROUPS: StatusGroup[] = [
    {
        id: "working",
        title: "Works today",
        summary: "Built and working in the current test build.",
        items: [
            {
                title: "Business sign-in",
                detail: "A business signs in with its email address and password. Reopening the app brings it back to its services.",
            },
            {
                title: "Services with slots, or unlimited",
                detail: "Create a service such as a wardrobe and give it a fixed number of numbered slots, or make it unlimited so it never runs full.",
            },
            {
                title: "Service details",
                detail: "A service can carry a description, a location, the dates of an event and a price. The price is information only: tickit takes no payments.",
            },
            {
                title: "Issuing QR tickets",
                detail: "One tap issues a ticket with the next free number and shows a signed QR code.",
            },
            {
                title: "Scanning and releasing tickets",
                detail: "Staff scan the QR code. The server checks the signature and the owner, shows the ticket, and releasing it hands the item back and frees the slot.",
            },
            {
                title: "Cancelling tickets and tidying the history",
                detail: "An active ticket can be cancelled, which frees its slot. A ticket that is no longer active can be removed from the history.",
            },
            {
                title: "Staff accounts with their own rights",
                detail: "The owner adds staff accounts and decides per person who may see the analytics and who may cancel or remove tickets.",
            },
            {
                title: "Who issued and who released",
                detail: "Every ticket records which staff member issued it and which one released it.",
            },
            {
                title: "Analytics",
                detail: "How full the services are and how many tickets were issued and released.",
            },
            {
                title: "Restoring deleted services",
                detail: "A deleted service is archived, not lost. The owner can put it back in use.",
            },
            {
                title: "Running on iPhone",
                detail: "The app is on its third TestFlight build and is being tested by staff only.",
            },
        ],
    },
    {
        id: "partial",
        title: "Being built",
        summary: "In progress right now, or built in part and not usable yet.",
        items: [
            {
                title: "Kinds of service",
                detail: "Coming: services for a tailor, dry cleaning, repairs and luggage next to the wardrobe. Today every service works the same way.",
            },
            {
                title: "Tickets with a note, due date and price",
                detail: "Coming: a note on the ticket, a date the item is due, a \"ready for pickup\" state and a price per ticket.",
            },
            {
                title: "Customer accounts",
                detail: "Customer accounts exist in the code, with sign-in by a code sent by email. No mail service is set up yet, so customers cannot sign in.",
            },
            {
                title: "Android",
                detail: "The Flutter project includes an Android app. It has not been built or tested.",
            },
        ],
    },
    {
        id: "missing",
        title: "Not available",
        summary: "Not built, or not offered at this stage.",
        items: [
            {
                title: "Public release",
                detail: "tickit is not in the App Store or on Google Play. The test build goes to staff only.",
            },
            {
                title: "Tickets on the customer's phone",
                detail: "A ticket cannot be sent to a customer's phone yet, and customers have no ticket list to open.",
            },
            {
                title: "Pricing and plans",
                detail: "There are no prices, plans or trials. tickit is not sold as a service yet.",
            },
            {
                title: "Payments",
                detail: "tickit does not take payments. A price on a service is shown as information only.",
            },
            {
                title: "Offline use",
                detail: "Issuing and scanning tickets both need a connection to the server.",
            },
        ],
    },
];

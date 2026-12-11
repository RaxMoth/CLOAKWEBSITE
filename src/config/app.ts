/**
 * App Configuration
 * Central facts about tickit that several pages share.
 *
 * Everything here describes the product as it is built today. When the app
 * or backend changes, update this file and `src/config/status.ts` first.
 */

export const APP_CONFIG = {
    // The wordmark is always lowercase, also at the start of a sentence.
    name: "tickit",
    tagline: "Digital claim tickets",
    description:
        "Digital claim tickets instead of paper slips. Whatever a customer hands over, a coat, a suit, a bag or a repair, gets a signed QR ticket that staff scan to hand it back.",

    // Shown in the header, footer and on the status page.
    stage: "In testing",
    lastUpdated: "11 December 2026",

    // Same palette as the mobile app. The Tailwind theme in
    // tailwind.config.js carries the full set.
    colors: {
        primary: "#132B40", // navy
        primaryDark: "#0B1C2B", // deep navy
        primaryLight: "#2E4D68", // soft navy
        secondary: "#3FC1AC", // teal
        accent: "#3FC1AC", // teal
        background: "#F7F3EC", // cream
        surface: "#FFFDF9", // warm white
        success: "#2F8F4E",
        warning: "#B7770F",
        danger: "#C9523D",
        info: "#2F6DA8",
    },

    // Navigation
    navigation: [
        { label: "Home", href: "/" },
        { label: "How it works", href: "/about" },
        { label: "Features", href: "/features" },
        { label: "Status", href: "/status" },
    ],

    // Timeouts (in ms)
    timeouts: {
        api: 10000,
        notification: 5000,
        debounce: 300,
    },
};

/**
 * Screens of the mobile app with demo data. They were captured in November
 * 2026 from an earlier build, before the app was renamed tickit and changed
 * from green to navy and teal. Captions and alt texts say so; retake them
 * from the current build and then drop the "earlier build" wording.
 */
export const APP_SCREENSHOTS = {
    welcome: {
        src: "/screenshots/app-welcome.jpg",
        alt: "Welcome screen of an earlier build in the old green design with a coat hanger logo: the choice between Business and Customer",
        caption: "Earlier build: choosing business or customer",
    },
    dashboard: {
        src: "/screenshots/app-dashboard.jpg",
        alt: "Service list of an earlier build in the old green design: Bag Storage with 40 slots and Main Cloakroom with 150 slots",
        caption: "Earlier build: a business's services and their slots",
    },
    ticketQr: {
        src: "/screenshots/app-ticket-qr.jpg",
        alt: "A generated ticket in an earlier build in the old green design, on a ticket-shaped card: a QR code, slot number 4 and the ticket ID",
        caption: "Earlier build: a signed QR ticket for slot 4",
    },
    guestTickets: {
        src: "/screenshots/app-guest-tickets.jpg",
        alt: "A customer's My Tickets screen in an earlier build in the old green design, with one active ticket for slot 5 and one released ticket for slot 4",
        caption: "Earlier build: a customer's ticket list. Customers cannot sign in yet",
    },
} as const;

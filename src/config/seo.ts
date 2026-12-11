/**
 * SEO Configuration for the tickit website
 */

import { MetaTags } from "../types";
import { APP_CONFIG } from "./app";

export const SITE_CONFIG = {
    name: APP_CONFIG.name,
    description: APP_CONFIG.description,
};

/** Page metadata, keyed by route path. */
export const PAGE_META: Record<string, MetaTags> = {
    "/": {
        title: "tickit | Digital claim tickets",
        description:
            "Digital claim tickets instead of paper slips, for wardrobes, tailors, dry cleaners, repair shops and luggage rooms. Staff issue a signed QR ticket and scan it to hand the item back. In testing.",
        keywords: [
            "claim ticket",
            "QR tickets",
            "wardrobe",
            "coat check",
            "tailor",
            "dry cleaning",
            "repair",
            "luggage storage",
        ],
        ogType: "website",
    },
    "/about": {
        title: "How it works | tickit",
        description:
            "How tickit issues, scans and releases signed QR claim tickets, step by step for a business and its staff.",
        keywords: ["how it works", "QR ticket", "claim ticket", "scan"],
        ogType: "website",
    },
    "/features": {
        title: "Features | tickit",
        description:
            "What is inside tickit: HMAC-signed QR codes, staff accounts with their own rights, row-level slot locking and a Flutter app.",
        keywords: ["HMAC", "JWT", "PostgreSQL", "Go", "Flutter"],
        ogType: "website",
    },
    "/status": {
        title: "Project status | tickit",
        description:
            "What works in tickit today, what is being built and what is not available yet.",
        keywords: ["status", "roadmap", "in testing"],
        ogType: "website",
    },
};

export const DEFAULT_META = PAGE_META["/"];

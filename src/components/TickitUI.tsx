import React, { useId } from "react";
import type { LucideIcon } from "lucide-react";
import { Squiggle } from "./Waves";

/**
 * Small building blocks of the tickit look, matching the mobile app's
 * shared widgets: the ticket-stub mark, icon pebbles, chips, section
 * headings with a squiggle, and the scalloped ticket card.
 */

type Tone = "teal" | "navy" | "amber" | "terracotta" | "sand";

const toneStyles: Record<Tone, { surface: string; ink: string }> = {
    teal: { surface: "bg-teal-light", ink: "text-teal-dark" },
    navy: { surface: "bg-navy", ink: "text-teal" },
    amber: { surface: "bg-amber-light", ink: "text-amber-ink" },
    terracotta: { surface: "bg-terracotta-light", ink: "text-terracotta-ink" },
    sand: { surface: "bg-sand", ink: "text-ink-soft" },
};

const STUB = { light: "#132B40", navy: "#F7F3EC" };

/**
 * The logo mark: a rounded ticket stub with a round notch on its right
 * edge and a teal dot sitting in the notch. Same geometry as the app's
 * `assets/brand/tickit-mark.svg` (1024 design space).
 *
 * `on` names the background it sits on: the stub is navy on light
 * backgrounds and cream on navy. The dot is always teal.
 */
export const TickitMark: React.FC<{
    on?: "light" | "navy";
    /** Rendered height in pixels; the width follows the 740:464 box. */
    size?: number;
    /** Give a title when the mark stands alone; beside the wordmark it is decoration. */
    title?: string;
    className?: string;
}> = ({ on = "light", size = 32, title, className = "" }) => {
    // Header and footer both draw the mark, so the mask needs its own id.
    const maskId = `tickit-stub-${useId().replace(/:/g, "")}`;
    return (
        <svg
            viewBox="150 280 740 464"
            width={Math.round((size * 740) / 464)}
            height={size}
            role={title ? "img" : undefined}
            aria-label={title}
            aria-hidden={title ? undefined : true}
            className={`shrink-0 ${className}`}
        >
            <defs>
                <mask id={maskId}>
                    <rect x="182" y="312" width="600" height="400" rx="96" fill="#fff" />
                    <circle cx="782" cy="512" r="112" fill="#000" />
                </mask>
            </defs>
            <rect
                x="182"
                y="312"
                width="600"
                height="400"
                fill={STUB[on]}
                mask={`url(#${maskId})`}
            />
            <circle cx="782" cy="512" r="74" fill="#3FC1AC" />
        </svg>
    );
};

/** The logo: the mark with the lowercase wordmark beside it. */
export const TickitLogo: React.FC<{
    on?: "light" | "navy";
    size?: number;
    className?: string;
}> = ({ on = "light", size = 30, className = "" }) => (
    <span
        className={`inline-flex items-center gap-2.5 font-display text-2xl font-semibold lowercase tracking-tight ${
            on === "navy" ? "text-cream" : "text-navy"
        } ${className}`}
    >
        <TickitMark on={on} size={size} />
        tickit
    </span>
);

/** An icon on a soft, slightly uneven pebble instead of a perfect circle. */
export const IconBlob: React.FC<{
    icon: LucideIcon | React.FC<{ className?: string }>;
    tone?: Tone;
    size?: "sm" | "md" | "lg";
    className?: string;
}> = ({ icon: Icon, tone = "teal", size = "md", className = "" }) => {
    const box = { sm: "h-11 w-11", md: "h-14 w-14", lg: "h-20 w-20" }[size];
    const glyph = { sm: "h-5 w-5", md: "h-7 w-7", lg: "h-10 w-10" }[size];
    const style = toneStyles[tone];
    return (
        <span
            className={`blob inline-flex shrink-0 items-center justify-center ${box} ${style.surface} ${style.ink} ${className}`}
        >
            <Icon className={glyph} aria-hidden="true" />
        </span>
    );
};

/** Small rounded label, e.g. a status or a count. */
export const Chip: React.FC<{
    tone?: Tone;
    children: React.ReactNode;
    className?: string;
}> = ({ tone = "teal", children, className = "" }) => {
    const style = toneStyles[tone];
    return (
        <span className={`chip ${style.surface} ${style.ink} ${className}`}>
            {children}
        </span>
    );
};

/** Section heading with the squiggle underneath and an optional intro line. */
export const SectionHeading: React.FC<{
    title: React.ReactNode;
    intro?: React.ReactNode;
    align?: "left" | "center";
    as?: "h2" | "h3";
    className?: string;
}> = ({ title, intro, align = "left", as: Tag = "h2", className = "" }) => {
    const centered = align === "center";
    return (
        <div
            className={`${centered ? "text-center" : ""} ${className}`}
        >
            <Tag className="text-3xl sm:text-4xl">{title}</Tag>
            <Squiggle className={`mt-3 ${centered ? "mx-auto" : ""}`} />
            {intro && (
                <p
                    className={`mt-4 max-w-2xl text-lg text-ink-soft ${
                        centered ? "mx-auto" : ""
                    }`}
                >
                    {intro}
                </p>
            )}
        </div>
    );
};

/**
 * A card shaped like a torn-off ticket: rounded top, scalloped bottom edge.
 * The shadow is a drop-shadow filter so it follows the scallops.
 */
export const TicketCard: React.FC<{
    children: React.ReactNode;
    className?: string;
}> = ({ children, className = "" }) => (
    <div
        className={className}
        style={{ filter: "drop-shadow(0 8px 14px rgba(19, 43, 64, 0.14))" }}
    >
        <div className="rounded-t-[26px] bg-surface px-6 pb-5 pt-6 sm:px-8 sm:pt-8">
            {children}
        </div>
        <div
            aria-hidden="true"
            className="h-[9px]"
            style={{
                backgroundImage:
                    "radial-gradient(ellipse 12px 9px at 12px 0, #FFFDF9 98%, transparent 100%)",
                backgroundSize: "24px 9px",
                backgroundRepeat: "repeat-x",
            }}
        />
    </div>
);

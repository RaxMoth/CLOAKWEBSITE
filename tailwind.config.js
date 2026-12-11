/**
 * The tickit look, shared with the mobile app: a navy primary, warm cream
 * surfaces and a teal accent; Fredoka headings and Nunito body text; soft,
 * rounded shapes.
 *
 * Teal is an accent for fills, dots and highlights on navy. It is not a text
 * or icon colour on cream (2.0:1); use `teal-dark` or `navy` there.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                // Neutrals (cream)
                cream: "#F7F3EC", // page, and text on navy
                surface: "#FFFDF9", // warm white card
                sand: "#EFE8DB", // deeper cream tint
                dune: "#E6DDCB", // deepest cream, the footer colour
                line: "#DDD3C1", // warm beige line

                // Navy (brand, primary)
                navy: {
                    DEFAULT: "#132B40", // primary
                    deep: "#0B1C2B", // hover, start of the header gradient
                    soft: "#2E4D68", // a lighter step, the middle header wave
                },

                // Teal (accent)
                teal: {
                    DEFAULT: "#3FC1AC", // accent on navy; fills and dots
                    light: "#D6F1EC", // pale teal tint
                    dark: "#17695D", // teal for text and icons on cream
                },

                // Attention: "in development", notes, almost full
                amber: {
                    DEFAULT: "#E3A23A",
                    light: "#FBEBCB",
                    dark: "#99620A",
                    ink: "#6E4605", // readable text on amber-light
                },
                // Errors and "full"
                terracotta: {
                    DEFAULT: "#E6835A",
                    light: "#F7D2C0",
                    dark: "#B85B35",
                    ink: "#7E3519", // readable text on terracotta-light
                },

                // Text
                ink: {
                    DEFAULT: "#10202E", // navy-black
                    soft: "#4F6070",
                    faint: "#7D8A95",
                },

                // Status (kept apart from the teal accent)
                success: "#2F8F4E",
                warning: "#B7770F",
                danger: "#C9523D",
                info: "#2F6DA8",
            },
            fontFamily: {
                display: ["Fredoka", "ui-rounded", "system-ui", "sans-serif"],
                sans: ["Nunito", "ui-rounded", "system-ui", "sans-serif"],
            },
            boxShadow: {
                // Soft navy-tinted shadows, like the app's cards
                soft: "0 6px 18px rgba(19, 43, 64, 0.10)",
                lift: "0 16px 36px rgba(19, 43, 64, 0.16)",
            },
            borderRadius: {
                card: "24px",
                field: "18px",
                panel: "32px",
            },
        },
    },
    plugins: [],
};

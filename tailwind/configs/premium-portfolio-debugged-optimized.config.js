const forms = require('@tailwindcss/forms');
const containerQueries = require('@tailwindcss/container-queries');

const baseConfig = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#1c1b1b",
                        "on-primary-container": "#636565",
                        "tertiary-fixed": "#e2e2e2",
                        "surface-bright": "#3a3939",
                        "error-container": "#93000a",
                        "primary-fixed-dim": "#c6c6c7",
                        "surface-dim": "#141313",
                        "surface-tint": "#c6c6c7",
                        "on-surface-variant": "#c4c7c8",
                        "secondary-fixed-dim": "#c8c6c5",
                        "tertiary-container": "#e2e2e2",
                        "outline": "#8e9192",
                        "on-primary-fixed-variant": "#454747",
                        "background": "#050505",
                        "on-error": "#690005",
                        "inverse-on-surface": "#313030",
                        "outline-variant": "#444748",
                        "inverse-surface": "#e5e2e1",
                        "on-secondary": "#313030",
                        "on-primary": "#2f3131",
                        "primary-container": "#e2e2e2",
                        "surface-container-low": "#1c1b1b",
                        "surface-container": "#201f1f",
                        "on-error-container": "#ffdad6",
                        "tertiary": "#ffffff",
                        "secondary": "#c8c6c5",
                        "on-surface": "#e5e2e1",
                        "on-secondary-fixed-variant": "#474646",
                        "surface-container-highest": "#353434",
                        "surface-container-high": "#2a2a2a",
                        "on-tertiary-fixed-variant": "#454747",
                        "surface": "#141313",
                        "error": "#ffb4ab",
                        "inverse-primary": "#5d5f5f",
                        "primary": "#ffffff",
                        "on-tertiary-fixed": "#1a1c1c",
                        "surface-container-lowest": "#0e0e0e",
                        "secondary-fixed": "#e5e2e1",
                        "surface-variant": "#353434",
                        "primary-fixed": "#e2e2e2",
                        "on-secondary-container": "#bab8b7",
                        "on-primary-fixed": "#1a1c1c",
                        "on-background": "#e5e2e1",
                        "on-tertiary-container": "#636565",
                        "secondary-container": "#4a4949",
                        "tertiary-fixed-dim": "#c6c6c7",
                        "on-tertiary": "#2f3131"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-lg": "48px",
                        "section-gap": "160px",
                        "stack-md": "24px",
                        "stack-sm": "8px",
                        "gutter": "32px",
                        "container-max": "1440px"
                    },
                    "fontFamily": {
                        "display-2xl": ["Space Grotesk"],
                        "display-lg-mobile": ["Space Grotesk"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "headline-md": ["Space Grotesk"],
                        "display-lg": ["Space Grotesk"],
                        "label-caps": ["Inter"]
                    },
                    "fontSize": {
                        "display-2xl": ["120px", {"lineHeight": "1.1", "letterSpacing": "-0.04em", "fontWeight": "700"}],
                        "display-lg-mobile": ["48px", {"lineHeight": "1.15", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-md": ["16px", {"lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400"}],
                        "body-lg": ["20px", {"lineHeight": "1.6", "letterSpacing": "-0.01em", "fontWeight": "400"}],
                        "headline-md": ["40px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "600"}],
                        "display-lg": ["72px", {"lineHeight": "1.1", "letterSpacing": "-0.03em", "fontWeight": "700"}],
                        "label-caps": ["12px", {"lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "600"}]
                    }
                },
            },
        }

module.exports = {
  ...baseConfig,
  content: ['./screens/premium-portfolio-debugged-optimized.html'],
  plugins: [forms, containerQueries],
};

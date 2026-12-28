const forms = require('@tailwindcss/forms');
const containerQueries = require('@tailwindcss/container-queries');

const baseConfig = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-background": "#e5e2e1",
                        "background": "#0e0e0e",
                        "surface": "#141313",
                        "primary": "#00f2ff",
                        "secondary": "#a855f7",
                        "tertiary": "#ffffff",
                        "outline-variant": "rgba(255, 255, 255, 0.1)",
                        "surface-container": "rgba(20, 19, 19, 0.6)",
                        "on-surface-variant": "#c4c7c8"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "2xl": "2rem",
                        "3xl": "3rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-lg": "48px",
                        "container-max": "1440px",
                        "stack-md": "24px",
                        "section-gap": "160px",
                        "gutter": "32px",
                        "stack-sm": "8px"
                    },
                    "fontFamily": {
                        "display": ["Space Grotesk", "sans-serif"],
                        "body": ["Space Grotesk", "sans-serif"]
                    },
                    "fontSize": {
                        "display-2xl": ["120px", {"lineHeight": "1.05", "letterSpacing": "-0.05em", "fontWeight": "700"}],
                        "body-lg": ["20px", {"lineHeight": "1.6", "letterSpacing": "-0.01em", "fontWeight": "400"}],
                        "label-caps": ["12px", {"lineHeight": "1.0", "letterSpacing": "0.2em", "fontWeight": "700"}],
                        "headline-md": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.03em", "fontWeight": "600"}],
                        "body-md": ["16px", {"lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400"}],
                        "display-lg-mobile": ["56px", {"lineHeight": "1.1", "letterSpacing": "-0.03em", "fontWeight": "700"}],
                        "display-lg": ["80px", {"lineHeight": "1.05", "letterSpacing": "-0.04em", "fontWeight": "700"}]
                    }
                },
            },
        }

module.exports = {
  ...baseConfig,
  content: ['./screens/premium-glassmorphic-portfolio-animated-functional.html'],
  plugins: [forms, containerQueries],
};

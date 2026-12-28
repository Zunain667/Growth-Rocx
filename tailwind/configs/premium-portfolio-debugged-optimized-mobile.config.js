const forms = require('@tailwindcss/forms');
const containerQueries = require('@tailwindcss/container-queries');

const baseConfig = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "surface-container-high": "#2a2a2a",
                        "on-error": "#690005",
                        "surface-tint": "#ffb4a8",
                        "on-surface": "#e2e2e2",
                        "on-secondary-container": "#b4b5b5",
                        "on-secondary-fixed": "#1a1c1c",
                        "on-background": "#e2e2e2",
                        "inverse-primary": "#c00100",
                        "secondary-container": "#454747",
                        "inverse-surface": "#e2e2e2",
                        "on-primary-container": "#5c0000",
                        "surface-container": "#1f1f1f",
                        "on-secondary-fixed-variant": "#454747",
                        "primary-container": "#ff5540",
                        "surface-container-lowest": "#0e0e0e",
                        "secondary-fixed": "#e2e2e2",
                        "on-tertiary-container": "#00285b",
                        "on-primary-fixed": "#410000",
                        "tertiary-fixed-dim": "#acc7ff",
                        "outline-variant": "#603e39",
                        "primary": "#ffb4a8",
                        "surface-variant": "#353535",
                        "on-surface-variant": "#ebbbb4",
                        "error": "#ffb4ab",
                        "on-primary-fixed-variant": "#930100",
                        "surface": "#131313",
                        "surface-dim": "#131313",
                        "surface-container-low": "#1b1b1b",
                        "surface-bright": "#393939",
                        "secondary-fixed-dim": "#c6c6c7",
                        "error-container": "#93000a",
                        "tertiary-container": "#488fff",
                        "surface-container-highest": "#353535",
                        "on-error-container": "#ffdad6",
                        "outline": "#b18780",
                        "background": "#131313",
                        "tertiary": "#acc7ff",
                        "secondary": "#c6c6c7",
                        "inverse-on-surface": "#303030",
                        "tertiary-fixed": "#d7e2ff",
                        "primary-fixed": "#ffdad4",
                        "primary-fixed-dim": "#ffb4a8",
                        "on-tertiary": "#002f67",
                        "on-tertiary-fixed": "#001a40",
                        "on-secondary": "#2f3131",
                        "on-primary": "#690100",
                        "on-tertiary-fixed-variant": "#004491"
                    },
                    borderRadius: {
                        "DEFAULT": "8px",
                        "lg": "12px",
                        "xl": "16px",
                        "full": "9999px"
                    },
                    spacing: {
                        "gutter": "24px",
                        "xxl": "128px",
                        "md": "16px",
                        "lg": "32px",
                        "margin": "40px",
                        "xl": "64px",
                        "xs": "4px",
                        "sm": "8px",
                        "base": "4px",
                        "container-max": "1440px"
                    },
                    fontFamily: {
                        "display-lg-mobile": ["Anybody", "Space Grotesk"],
                        "headline-lg": ["Anybody", "Space Grotesk"],
                        "display-lg": ["Anybody", "Space Grotesk"],
                        "body-md": ["Hanken Grotesk"],
                        "headline-md": ["Anybody", "Space Grotesk"],
                        "headline-sm": ["Anybody", "Space Grotesk"],
                        "body-lg": ["Hanken Grotesk"],
                        "label-lg": ["JetBrains Mono"]
                    }
                },
            },
        }

module.exports = {
  ...baseConfig,
  content: ['./screens/premium-portfolio-debugged-optimized-mobile.html'],
  plugins: [forms, containerQueries],
};

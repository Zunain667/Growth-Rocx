const forms = require('@tailwindcss/forms');
const containerQueries = require('@tailwindcss/container-queries');

const baseConfig = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                "on-surface-variant": "#ebbbb4",
                "on-primary": "#690100",
                "on-primary-fixed": "#410000",
                "surface-container-low": "#1b1b1b",
                "on-primary-container": "#5c0000",
                "surface-bright": "#393939",
                "surface-variant": "#353535",
                "tertiary-container": "#488fff",
                "secondary-fixed-dim": "#c6c6c7",
                "on-secondary-container": "#b4b5b5",
                "on-secondary-fixed": "#1a1c1c",
                "surface-container-highest": "#353535",
                "on-secondary": "#2f3131",
                "on-error-container": "#ffdad6",
                "on-tertiary-fixed": "#001a40",
                "surface-container-high": "#2a2a2a",
                "surface": "#131313",
                "primary-fixed-dim": "#ffb4a8",
                "error": "#ffb4ab",
                "secondary": "#c6c6c7",
                "error-container": "#93000a",
                "on-primary-fixed-variant": "#930100",
                "tertiary-fixed": "#d7e2ff",
                "on-surface": "#e2e2e2",
                "on-background": "#e2e2e2",
                "primary-container": "#ff5540",
                "on-tertiary-container": "#00285b",
                "inverse-on-surface": "#303030",
                "tertiary": "#acc7ff",
                "surface-tint": "#ffb4a8",
                "primary-fixed": "#ffdad4",
                "surface-dim": "#131313",
                "surface-container-lowest": "#0e0e0e",
                "primary": "#ffb4a8",
                "on-secondary-fixed-variant": "#454747",
                "on-error": "#690005",
                "background": "#131313",
                "inverse-primary": "#c00100",
                "on-tertiary": "#002f67",
                "secondary-container": "#454747",
                "inverse-surface": "#e2e2e2",
                "secondary-fixed": "#e2e2e2",
                "on-tertiary-fixed-variant": "#004491",
                "outline": "#b18780",
                "surface-container": "#1f1f1f",
                "tertiary-fixed-dim": "#acc7ff",
                "outline-variant": "#603e39"
            },
            "borderRadius": {
                "DEFAULT": "0px",
                "lg": "0px",
                "xl": "0px",
                "full": "9999px"
            },
            "spacing": {
                "margin": "40px",
                "sm": "8px",
                "xs": "4px",
                "lg": "32px",
                "xl": "64px",
                "xxl": "128px",
                "gutter": "24px",
                "md": "16px",
                "base": "4px"
            },
            "fontFamily": {
                "display-lg": ["Anybody"],
                "label-lg": ["JetBrains Mono"],
                "headline-sm": ["Anybody"],
                "headline-md": ["Anybody"],
                "headline-lg": ["Anybody"],
                "body-md": ["Hanken Grotesk"],
                "body-lg": ["Hanken Grotesk"]
            }
          }
        }
      }

module.exports = {
  ...baseConfig,
  content: ['./screens/project-onboarding.html'],
  plugins: [forms, containerQueries],
};

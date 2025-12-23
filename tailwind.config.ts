
import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./index.html",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0dccf2',
                    dark: '#0bb6d9',
                    light: '#e7f9fd',
                },
                navy: {
                    DEFAULT: '#0d191c',
                    light: '#1a2c32',
                    accent: '#2a3d44',
                },
                background: {
                    alt: '#f8fbfc',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(13, 25, 28, 0.08)',
            }
        },
    },
    plugins: [],
};
export default config;

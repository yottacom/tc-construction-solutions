import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // TC Construction brand colors - warm Texas palette
        terracotta: {
          50: '#fef7f4',
          100: '#fdeee8',
          200: '#fad9cb',
          300: '#f5b89a',
          400: '#ef8f62',
          500: '#e86d3a', // Primary terracotta/rust
          600: '#d85420',
          700: '#b4421a',
          800: '#92381b',
          900: '#77311a',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e6',
          300: '#f5e8d3',
          400: '#edd8b8',
          500: '#e5c89c',
        },
        charcoal: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#262626',
        },
        sand: {
          100: '#f8f6f3',
          200: '#f0ebe4',
          300: '#e5ddd2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(38, 38, 38, 0.9) 0%, rgba(77, 49, 26, 0.85) 100%)',
        'cta-gradient': 'linear-gradient(135deg, #d85420 0%, #e86d3a 50%, #ef8f62 100%)',
      },
      boxShadow: {
        'warm': '0 4px 14px 0 rgba(232, 109, 58, 0.15)',
        'warm-lg': '0 10px 40px 0 rgba(232, 109, 58, 0.2)',
      },
    },
  },
  plugins: [],
} satisfies Config;

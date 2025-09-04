/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,jsx,css,scss}"],
  theme: {
    extend: { 
      animation: {
        'skeleton': 'pulse 1s alternate infinite',
      },
      colors: {
        primary: {
          DEFAULT: "#319754",
          light: "#3EBD69",
          on: "#FFF",
          disabled:"6b7280"
        },
        secondary: {
          DEFAULT: "#6d819e",
          light:"#94a3b8",
          on: "#FFF",
          disabled:"6b7280"
        },
        overlay: {
          DEFAULT: "#06060666",
          on: "#FFF"
        },
        surface: {
          DEFAULT:"#1f2937",
          light: "#374151",
          dark: "#111827",
          on: "#FFF",
          disabled:"6b7280"
        },  
        body: {
          DEFAULT: "#111827",
          on: "#FFF",
          disabled:"6b7280"
        },
        success: {
          DEFAULT: "#4ade80",
          on: "#FFF",
          disabled:"6b7280"
        },
        alert: {
          DEFAULT: "#f97316",
          on: "#FFF",
          disabled:"6b7280"
        },
        error: {
          DEFAULT: "#ef4444",
          on: "#FFF",
          disabled:"6b7280"
        }
        
      },
    },
  },
  plugins: [],
};

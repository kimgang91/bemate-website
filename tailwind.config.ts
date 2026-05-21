import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF6",
          100: "#FAF3E7",
          200: "#F5EAD8",
          300: "#EFDDC1",
          400: "#E5CBA1",
        },
        amber: {
          50: "#FBF4E8",
          100: "#F1E0BD",
          200: "#E2C188",
          300: "#D1A465",
          400: "#C28A4A",
          500: "#B57438",
          600: "#9A5E2B",
          700: "#7C4A22",
        },
        cocoa: {
          50: "#F6EFE7",
          100: "#E6D5C1",
          200: "#B79378",
          300: "#8A6446",
          400: "#5C3A21",
          500: "#3F2818",
          600: "#2A1A10",
        },
        blush: {
          50: "#FCF3EE",
          100: "#F5D5C8",
          200: "#E9B6A1",
          300: "#D89279",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "system-ui",
          "sans-serif",
        ],
        handwritten: [
          "Caveat",
          "Gaegu",
          "Pretendard Variable",
          "Pretendard",
          "cursive",
        ],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(92, 58, 33, 0.15)",
        glow: "0 20px 60px -15px rgba(194, 138, 74, 0.35)",
      },
      backgroundImage: {
        "gradient-cream":
          "linear-gradient(135deg, #FDFBF6 0%, #F5EAD8 50%, #EFDDC1 100%)",
        "gradient-amber":
          "linear-gradient(135deg, #FAF3E7 0%, #E2C188 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "fade-up": "fadeUp 0.9s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

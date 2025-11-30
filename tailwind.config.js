export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Lato", "sans-serif"],
        heading: ["Playfair Display"],
      },
      fontSize: {
        "heading-1": "45px",
        "heading-2": "35px",
        "heading-phone": "25px",
      },
      colors: {
        "heading-black": "#302637",
        "body-gray": "#302836",
        "body-gray-light": "#746E78",
        "progress-light": "#F26D89",
        "progess-dark": "#F23D63",
        "button-pink": "#F26D89",
        "border-gray": "#DBDADC",
        "bgc-gray": "#F5F5F5",
      },
      boxShadow: {
        1: "0 1px 1px 0 rgba(126, 99, 105, 0.04), 0 4px 4px 0 rgba(126, 99, 105, 0.03), 0 8px 8px 0 rgba(126, 99, 105, 0.02)",
        share: "0 2px 20px 0px rgba(0, 0, 0, 0.09)",
        return: "2px 3px 10px 0px rgba(0, 0, 0, 0.09)",
      },
      dropShadow: {
        "3xl": "0 0 0 10px rgba(242, 109, 137, 0.2)",
      },
    },
  },
  plugins: [],
};

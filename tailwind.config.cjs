module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
      },
      colors: {
        gold: '#e7c873',
        blue: '#1f4f8b',
        red: '#c94a48',
        graybg: '#f7f7fa',
        badge: '#e94f4f',
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl: '20px',
        badge: '12px',
      },
    },
  },
  plugins: [],
}

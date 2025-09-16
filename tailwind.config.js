/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(170, 70%, 45%)',
        bg: 'hsl(220, 10%, 97%)',
        surface: 'hsl(220, 10%, 100%)',
        textPrimary: 'hsl(220, 10%, 25%)',
        textSecondary: 'hsl(220, 10%, 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 10%, 0.08)',
        'modal': '0 12px 32px hsla(220, 10%, 10%, 0.16)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.22,1,0.36,1)',
        'base': '250ms cubic-bezier(0.22,1,0.36,1)',
        'slow': '400ms cubic-bezier(0.22,1,0.36,1)',
      }
    },
  },
  plugins: [],
}
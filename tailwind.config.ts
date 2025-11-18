/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        xl: '1280px',
        '2xl': '1440px',
      },
    },

    extend: {
      /* ------------------------------------------------------ */
      /* 🔵 1. Modern CLM Colors (Semantic + Shades)             */
      /* ------------------------------------------------------ */
      colors: {
        clm: {
          blue: {
            50: '#f0f4ff',
            100: '#e0e9ff',
            200: '#c7d4fe',
            300: '#a5b4fc',
            400: '#818cf8',
            500: '#0C1A63',     // PRIMARY BLUE
            600: '#09144D',
            700: '#070f3a',
            800: '#050b2d',
            900: '#030820',
          },
          gold: {
            50: '#fffbeb',
            100: '#fef3c7',
            200: '#fde68a',
            300: '#fcd34d',
            400: '#fbbf24',
            500: '#D4A527',     // PRIMARY GOLD
            600: '#ca8a04',
            700: '#a16207',
            800: '#854d0e',
            900: '#713f12',
          },

          /* Semantic naming (modern design) */
          primary: '#0C1A63',
          secondary: '#D4A527',
          dark: '#09144D',
          light: '#F8FAFC',
          text: '#334155',
        },
      },

      /* ------------------------------------------------------ */
      /* 🅰️ 2. Modern Fonts                                      */
      /* ------------------------------------------------------ */
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },

      /* ------------------------------------------------------ */
      /* 🟦 3. Rounded Corners (Modern UI)                       */
      /* ------------------------------------------------------ */
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        glass: '22px',
      },

      /* ------------------------------------------------------ */
      /* 🌫 4. Modern Shadows (Neo-Glass, Soft UI)               */
      /* ------------------------------------------------------ */
      boxShadow: {
        soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        card: '0 4px 25px -5px rgba(12, 26, 99, 0.1), 0 10px 10px -5px rgba(12, 26, 99, 0.04)',
        hover: '0 25px 50px -12px rgba(12, 26, 99, 0.25)',
        glow: '0 0 40px rgba(212, 165, 39, 0.2)',
        gold: '0 0 30px rgba(212, 165, 39, 0.25)',
        glass: '0 8px 32px rgba(255,255,255,0.15)',
      },

      /* ------------------------------------------------------ */
      /* 🎞 5. Modern Animations                                 */
      /* ------------------------------------------------------ */
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 4s linear infinite',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'spotlight': 'spotlight 6s ease infinite',
        'gradient-flow': 'gradientFlow 10s ease infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: 0, transform: 'translateY(-40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        spotlight: {
          '0%': { opacity: 0.2, transform: 'translate(-50%, -50%) scale(1)' },
          '50%': { opacity: 0.45, transform: 'translate(-40%, -40%) scale(1.15)' },
          '100%': { opacity: 0.2, transform: 'translate(-50%, -50%) scale(1)' },
        },
        gradientFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },

      /* ------------------------------------------------------ */
      /* 🌄 6. Modern Backgrounds & Gradients                    */
      /* ------------------------------------------------------ */
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #0C1A63 0%, #1E2D8C 50%, #09144D 100%)',
        'gold-gradient':
          'linear-gradient(135deg, #D4A527 0%, #E8C15A 50%, #F59E0B 100%)',
        'glass-light':
          'linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.3))',
      },

      /* ------------------------------------------------------ */
      /* 🔳 7. Mix-ins for modern UI                              */
      /* ------------------------------------------------------ */
      backdropBlur: {
        xs: '2px',
      },
      spacing: {
        '4.5': '1.125rem',
        '18': '4.5rem',
        '25': '6.5rem',
      },
    },
  },

  plugins: [],
};

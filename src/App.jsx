import React from 'react';
import Home from './pages/Home';

// Custom YaadiGo Colors for Tailwind config injection
const PRIMARY_GREEN = '#4CAF50';
const ACCENT_RED = '#E53935';

export default function App() {
  return (
    <div className="font-sans antialiased min-h-screen flex flex-col" style={{ scrollBehavior: 'smooth' }}>
        {/* Tailwind Configuration for Inter font and Custom Colors */}
        <script>{`
          tailwind.config = {
              theme: {
                  extend: {
                      fontFamily: {
                          sans: ['Inter', 'sans-serif'],
                      },
                      colors: {
                          'yaadi-green': '${PRIMARY_GREEN}',
                          'yaadi-red': '${ACCENT_RED}',
                      }
                  },
              },
          }
        `}</script>
        <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
            html { scroll-behavior: smooth; }
            /* Global styles from src/styles/index.css */
            .shadow-3xl {
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            }
        `}</style>
      <Home />
    </div>
  );
}
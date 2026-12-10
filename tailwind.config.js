/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Short laptop screens (e.g. 1280x800), where the About page needs tighter spacing to stay one screen.
      screens: { short: { raw: '(min-width: 768px) and (max-height: 820px)' }, wide: { raw: '(min-width: 1024px) and (orientation: landscape)' } },
      // `wide`: large landscape screens, where a wide photo can fill the screen (a portrait iPad Pro keeps the stacked layout).
      fontFamily: {
        // Free stand-in for Pinarello's TT Norms Pro (paid, TypeType).
        albert: ['"Albert Sans"', 'sans-serif'],
      },
      // The type scale from DESIGN_PROMPT.md. Every heading on the site is `title`; names of cards and people are `heading`;
      // `lead` is the hero line and the story. Body text is 16-17px, captions 13px.
      fontSize: {
        title: ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '600' }],
        lead: ['clamp(1.375rem, 2.4vw, 2rem)', { lineHeight: '1.3', letterSpacing: '-0.02em', fontWeight: '500' }],
        heading: ['1.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
      },
    },
  },
  plugins: [],
}

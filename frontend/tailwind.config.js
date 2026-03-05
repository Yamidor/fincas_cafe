/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                jungleGreen: "#1B4332",
                coffeeDark: "#3B1A08",
                parchment: "#F5E6C8",
                harvestGold: "#C8860A",
                leafGreen: "#52B788",
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'burlap': "url('/textures/burlap-texture.png')",
            }
        },
    },
    plugins: [],
}

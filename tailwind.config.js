/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
  "./App.{js,jsx,ts,tsx}", // root App file
  "./app/**/*.{js,jsx,ts,tsx}",
  "./components/**/*.{js,jsx,ts,tsx}",
  "./screens/**/*.{js,jsx,ts,tsx}", // if you have a screens/ folder
],

  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}
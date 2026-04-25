# Chronos - Life Awareness Dashboard

> A minimalist, psychological time-awareness Chrome Extension that replaces your New Tab page with a deep reminder of time's passage.

## 🎯 What is Chronos?

Chronos visualizes your life in real-time. It shows:

- **Current Age** - Years, months, days, and seconds (updates every second)
- **Life Progress** - What percentage of your estimated lifespan you've lived
- **Time Remaining** - How many years you likely have left
- **Visual Grid** - Your life as weeks, each representing 7 days
- **Motivational Messages** - Daily reminders to live intentionally

The design is intentionally minimalist and serious—not playful. It creates an emotional impact meant to inspire thoughtful living.

## ✨ Features

✅ **Real-time Age Counter** - Updates every second with current age  
✅ **Life Progress Bar** - Visual representation of life lived (0-100%)  
✅ **Week Grid Visualization** - See your entire lifespan as squares  
✅ **Dark/Light Mode Toggle** - Customizable theme  
✅ **Configurable Lifespan** - Choose 70, 80, 90, or 100 years  
✅ **Daily Motivational Messages** - Fresh inspiration every day  
✅ **localStorage Persistence** - Your data stays private, local  
✅ **Zero Analytics** - Complete privacy  
✅ **Production-Ready** - Clean, optimized code

## 🛠️ Tech Stack

- **Vue 3** - Composition API for reactive, modern component architecture
- **Tailwind CSS** - Utility-first styling for rapid, consistent design
- **Vite** - Lightning-fast build tool and dev server
- **Chrome Extension Manifest V3** - Latest Chrome extension standard
- **No Backend** - Fully client-side, uses localStorage only

## 📁 Project Structure

```
google extension/
├── manifest.json                 # Chrome Extension manifest
├── index.html                    # HTML entry point
├── vite.config.js               # Vite build configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Dependencies and scripts
├── .gitignore
├── README.md
└── src/
    ├── main.js                  # Vue app entry point
    ├── App.vue                  # Root component
    ├── style.css                # Global styles
    ├── components/
    │   ├── AgeCounter.vue       # Large age display
    │   ├── LifeProgressBar.vue  # Progress visualization
    │   ├── Settings.vue         # Settings panel
    │   └── OnboardingModal.vue  # First-time setup
    └── composables/
        ├── useAge.js            # Age calculation logic
        ├── useDateOfBirth.js    # DOB storage management
        └── useTheme.js          # Dark/light mode logic
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js 16+ and npm (or yarn/pnpm)
- Google Chrome/Chromium browser

### Step 1: Install Dependencies

```bash
cd "d:\Projects\google extension"
npm install
```

### Step 2: Build the Extension

```bash
npm run build
```

This creates a `dist/` folder with the compiled extension.

### Step 3: Load into Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **"Load unpacked"**
4. Navigate to the `dist/` folder and select it
5. The extension should now appear in your extensions list

### Step 4: Open a New Tab

Open a new tab (`Ctrl+T` or `Cmd+T`) and Chronos will replace the default new tab page.

On first use, you'll see an onboarding modal asking for your date of birth.

## 🔧 Development

For active development with hot reload:

```bash
npm run dev
```

This starts a Vite dev server. Then load the `dist/` folder in Chrome and refresh the extension each time you rebuild.

For a better workflow:

1. Make changes to Vue files
2. Run `npm run build`
3. Go to `chrome://extensions/`
4. Click the refresh icon on the Chronos extension
5. Open a new tab to see changes

## 📖 How to Use

### First Time Setup

1. Install the extension
2. Open a new tab
3. Enter your date of birth
4. Select your expected lifespan (70, 80, 90, or 100 years)
5. Click "Begin"

### Settings (bottom-right gear icon)

- **Change Date of Birth** - Update if needed
- **Change Lifespan** - Adjust your expected lifespan
- **Toggle Dark/Light Mode** - Switch between themes

All settings are saved to `localStorage` automatically.

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  'deep-slate': {
    50: '#f8fafc',
    // ... adjust colors
    950: '#020617'
  }
}
```

### Messages

Edit `src/components/LifeProgressBar.vue` to customize motivational messages:

```js
const messages = [
	'Time is limited. Use it wisely.',
	'Your custom message here.',
	// ...
]
```

### Lifespan Options

Edit `src/components/Settings.vue` and `src/components/OnboardingModal.vue` to add more lifespan options:

```vue
<button v-for="years in [70, 80, 90, 100, 110]" ...>
```

## 🔒 Privacy

- **No data collection** - Everything is local
- **No tracking** - No analytics or third-party services
- **Open source** - You can review every line of code
- **localStorage only** - Data never leaves your browser

## 💡 Performance

- **Lightweight** - ~15KB gzipped
- **Zero dependencies beyond Vue** - No bloat
- **Optimized animations** - 60fps smooth performance
- **Minimal CPU usage** - Even with updates every second

## 🐛 Troubleshooting

### Extension not loading?

1. Check that `dist/` folder exists after `npm run build`
2. Verify all files are present (manifest.json, index.html, etc.)
3. Try removing and re-adding the extension

### Age not updating?

1. Check the date of birth is set correctly
2. Make sure JavaScript is enabled in Chrome
3. Try refreshing the extension: `chrome://extensions/` → refresh button

### Styling looks wrong?

1. Verify Tailwind CSS is built: check `dist/` for CSS files
2. Hard refresh the new tab: `Shift+F5` or `Ctrl+Shift+R`
3. Clear Chrome cache if needed

### Build failing?

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

## 📝 License

This project is open source and available under the MIT License.

---

Made with ❤️ to help you live intentionally.

**Remember: Time is limited. Use it wisely.**

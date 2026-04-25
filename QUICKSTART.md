# Quick Start Guide - Chronos Extension

## 🎯 Get Started in 5 Minutes

### 1. Install Dependencies

```powershell
cd "d:\Projects\google extension"
npm install
```

### 2. Build the Extension

```powershell
npm run build
```

### 3. Load into Chrome

- Open `chrome://extensions/`
- Enable **Developer mode** (top-right toggle)
- Click **"Load unpacked"**
- Select the `dist/` folder
- Done! ✅

### 4. Test It Out

- Open a new tab (`Ctrl+T`)
- Enter your date of birth
- Enjoy!

---

## 🔄 Development Workflow

For active development:

```powershell
# Terminal 1: Watch for changes
npm run dev

# Then in Chrome:
# 1. Go to chrome://extensions/
# 2. Click refresh on the Chronos extension after each change
# 3. Open new tab to see updates
```

---

## 📦 Build Output

After running `npm run build`, you'll have:

```
dist/
├── index.html          # Main page
├── main.js             # Vue app + all components
├── style.css           # All styles
└── manifest.json       # Extension config
```

This folder is what you load into Chrome.

---

## ⚠️ Common Issues

**Extension won't load?**

- Make sure `dist/manifest.json` exists
- Check Developer mode is ON
- Try refreshing `chrome://extensions/`

**Styles look broken?**

- Hard refresh: `Ctrl+Shift+R`
- Check that `dist/style.css` exists
- Try rebuilding: `npm run build`

**Age not updating?**

- Enter date of birth in settings (gear icon)
- Check the browser console for errors
- Try opening a new tab

---

## 🎨 Customization Examples

### Change the main color

Edit `tailwind.config.js`:

```js
colors: {
  'deep-slate': {
    900: '#1a2a3a',  // Change these values
  }
}
```

### Add more motivational messages

Edit `src/components/LifeProgressBar.vue`:

```js
const messages = ['Time is limited.', 'Your message here']
```

### Change lifespan options

Edit both Settings.vue and OnboardingModal.vue:

```vue
v-for="years in [70, 80, 90, 100]"
```

---

## 📚 Architecture Overview

```
Vue App (App.vue)
├── AgeCounter.vue       (Display age)
├── LifeProgressBar.vue  (Progress visualization)
├── Settings.vue         (Settings panel)
└── OnboardingModal.vue  (First-time setup)

Composables (Business Logic)
├── useAge.js            (Calculate age in real-time)
├── useDateOfBirth.js    (Manage user data)
└── useTheme.js          (Dark/light mode)
```

All state is reactive with Vue 3 Composition API.
All data persists in localStorage.

---

## ✅ Features Checklist

- [x] Real-time age counter (updates every second)
- [x] Life progress percentage
- [x] Visual progress bar
- [x] Week grid visualization
- [x] Settings panel with toggles
- [x] Dark/light mode
- [x] Configurable lifespan
- [x] Daily motivational messages
- [x] localStorage persistence
- [x] Responsive design (mobile-ready)
- [x] Production-ready code
- [x] Smooth animations
- [x] Zero dependencies (except Vue)

---

## 🚀 Deploy

To share with others:

1. Zip the `dist/` folder
2. Share the zip file
3. They extract and load via `chrome://extensions/`

Or publish to Chrome Web Store (requires developer account and review process).

---

**Questions?** Check the main README.md for detailed documentation.

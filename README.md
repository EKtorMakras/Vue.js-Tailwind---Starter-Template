# Vue 3 + Vite + Tailwind Template

A production-ready Vue 3 template with a **scalable design system architecture**, Tailwind CSS v4, Pinia state management, Vue Router, and i18n support.

## ✨ Key Features

- ⚡ **Vue 3** + **Vite** - Lightning-fast HMR
- 🎨 **Scalable Design System** - Category-driven token architecture
- 🎭 **Multi-theme Support** - Dynamic theme switching (light, dark, custom themes)
- 🌈 **Tailwind CSS v4** - Utility-first styling with design tokens
- 📦 **Pinia** - Intuitive state management
- 🌍 **Vue I18n** - Internationalization support
- 🧭 **Vue Router** - Client-side routing
- 🔔 **Notification System** - Toast notifications
- 📐 **ESLint + Prettier** - Code quality and formatting

---

## 🚀 Quick Start

### Installation

```sh
pnpm install
```

### Development

```sh
pnpm run dev
```

### Build for Production

```sh
pnpm run build
```

### Lint & Format

```sh
pnpm run lint
pnpm run format
```

---

## 🎨 Design System - Quick Guide

### Overview

This template includes a **category-driven design system** that automatically generates:

- ✅ CSS custom properties (`tokens.css`)
- ✅ Tailwind theme configuration (`tailwind-theme.generated.js`)

**Everything is generated from a single source of truth:** [`src/design-system/tokens.js`](src/design-system/tokens.js)

### How to Customize Your Theme

**To customize colors, themes, and design tokens:**

1. **Open** [`src/design-system/tokens.js`](src/design-system/tokens.js)
2. **Edit** the values (colors, opacity, etc.)
3. **Save** - Changes auto-rebuild in dev mode (or run `pnpm run ds:build` for one-time build)
4. **Done!** Your changes are applied everywhere

### Example: Adding a New Theme

```js
// src/design-system/tokens.js
export default {
    colors: {
        themes: {
            light: {
                /* existing */
            },
            dark: {
                /* existing */
            },
            ocean: {
                // ← Add your new theme
                palette: {
                    primary: "#0ea5e9", // Custom primary color with auto-generated shades
                },
                surface: "#f0f9ff",
                "surface-fg": "#0c4a6e",
                sidebar: "#e0f2fe",
                card: "#f8fafc",
                // ... other tokens
            },
        },
    },
};
```

**That's it!** The build system automatically:

- Generates CSS variables for the new theme
- Creates Tailwind utilities
- Makes it available in the theme switcher

### Example: Changing Colors

```js
// src/design-system/tokens.js
export default {
    colors: {
        palette: {
            primary: "#your-color", // ← Change global primary
            success: "#your-color", // ← Change success color
            error: "#your-color", // ← Change error color
        },
        themes: {
            dark: {
                palette: {
                    primary: "#different-color", // ← Override for specific theme
                },
            },
        },
    },
    opacities: {
        hover: "0.08", // ← Adjust interaction states
        focus: "0.12",
        disabled: "0.38",
    },
};
```

### What Gets Generated?

**From tokens.js → Generates:**

1. **`tokens.css`** - CSS custom properties

```css
:root[data-theme="light"] {
    --primary-500: 3 140 179;
    --surface: 248 250 252;
}
```

2. **`tailwind-theme.generated.js`** - Tailwind config

```js
{
  colors: {
    primary: { 500: 'rgb(var(--primary-500) / <alpha-value>)' },
    surface: { DEFAULT: 'rgb(var(--surface) / <alpha-value>)' }
  }
}
```

3. **Result:** Use in templates

```vue
<div class="bg-primary-500 text-surface-fg">
  Theme-aware components!
</div>
```

### Architecture

```
src/design-system/
  tokens.js                    # ← EDIT THIS (source of truth)
  generated/
    tokens.css                 # ← Auto-generated (don't edit)
    tailwind-theme.generated.js # ← Auto-generated (don't edit)

scripts/
  build-design-system.js       # Main build orchestrator
  build-css.js                 # CSS generator
  build-tailwind.js            # Tailwind config generator
  generators/                  # Category-specific generators
    colors.js                  # Handles colors + themes + shades
    opacity.js                 # Handles opacity tokens
    index.js                   # Generator registry
```

**How it works:**

1. You edit `tokens.js`
2. Build script reads categories (colors, opacities, etc.)
3. Each category has a generator that produces CSS + Tailwind config
4. Outputs are written to `generated/` folder
5. Tailwind uses the generated theme
6. Your components use theme-aware utilities

### Adding New Categories

Want to add spacing, shadows, or typography tokens?

1. Add category to `tokens.js`:

```js
export default {
    colors: {
        /* ... */
    },
    spacing: {
        xs: "0.5rem",
        sm: "1rem",
        md: "1.5rem",
    },
};
```

2. Create generator in `scripts/generators/spacing.js`:

```js
export function generateCss(tokens) {
    /* ... */
}
export function generateTailwind(tokens) {
    /* ... */
}
```

3. Register in `scripts/generators/index.js`
4. Done! Zero changes to build script needed

### Commands

```sh
# Build design system once
pnpm run ds:build

# Development (auto-rebuilds on token changes)
pnpm run dev
```

---

## 📁 Project Structure

```
src/
├── assets/          # Static assets (CSS, images)
├── components/      # Vue components
│   └── base/        # Base/reusable components
├── composables/     # Vue composables
├── design-system/   # Design tokens & generated files
├── layouts/         # Layout components
├── locales/         # i18n translations
├── plugins/         # Vue plugins (i18n, dayjs)
├── router/          # Vue Router config
├── stores/          # Pinia stores
├── views/           # Page components
└── main.js          # App entry point

scripts/
├── generators/      # Design system generators
└── build-design-system.js
```

---

## 🎭 Theme System

### Using Themes in Components

```vue
<script setup>
import { useThemeStore } from "@/stores/useThemeStore";

const themeStore = useThemeStore();
</script>

<template>
    <!-- Current theme -->
    <p>{{ themeStore.currentTheme }}</p>

    <!-- Available themes (dynamic) -->
    <select @change="themeStore.setTheme($event.target.value)">
        <option
            v-for="theme in themeStore.availableThemes"
            :value="theme"
        >
            {{ theme }}
        </option>
    </select>

    <!-- Or cycle through themes -->
    <button @click="themeStore.cycleTheme">Toggle Theme</button>
</template>
```

Themes are automatically loaded from `tokens.js` - no hardcoding needed!

---

## 🌍 Internationalization

```vue
<script setup>
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
</script>

<template>
    <p>{{ t("welcome") }}</p>
    <button @click="locale = 'el'">Ελληνικά</button>
    <button @click="locale = 'en'">English</button>
</template>
```

---

## 🔔 Notifications

```vue
<script setup>
import { useNotifications } from "@/composables/useNotifications";

const { showSuccess, showError, showWarning, showInfo } = useNotifications();
</script>

<template>
    <button @click="showSuccess('Done!')">Success</button>
    <button @click="showError('Oops!', 'Error')">Error</button>
</template>
```

---

## 📚 Learn More

- **Design System Details:** See [`scripts/README.md`](scripts/README.md) for architecture deep-dive
- **Vue 3 Docs:** https://vuejs.org/
- **Tailwind CSS:** https://tailwindcss.com/
- **Vite Docs:** https://vitejs.dev/

---

## 🛠️ Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/)
- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

---

**Built with ❤️ for scalable Vue applications**

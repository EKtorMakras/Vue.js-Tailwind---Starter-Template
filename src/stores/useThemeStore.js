import { defineStore } from "pinia";
import { ref, computed } from "vue";
import tokens from "@/design-system/tokens.js";

export const useThemeStore = defineStore("theme", () => {
    const currentTheme = ref("light");

    // Get available themes dynamically from tokens
    const availableThemes = computed(() => {
        return Object.keys(tokens.colors?.themes || {});
    });

    function setTheme(newTheme) {
        // Validate theme exists
        if (!availableThemes.value.includes(newTheme)) {
            console.warn(`Theme "${newTheme}" not found. Defaulting to "light".`);
            newTheme = "light";
        }

        currentTheme.value = newTheme;
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    }

    function cycleTheme() {
        const themes = availableThemes.value;
        const currentIndex = themes.indexOf(currentTheme.value);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
    }

    function initTheme() {
        const saved = localStorage.getItem("theme");
        const initial = saved && availableThemes.value.includes(saved) ? saved : "light";
        setTheme(initial);
    }

    return {
        currentTheme,
        availableThemes,
        setTheme,
        cycleTheme,
        initTheme,
    };
});

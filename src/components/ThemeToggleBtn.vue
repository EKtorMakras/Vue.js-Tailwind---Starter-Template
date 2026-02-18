<script setup>
import { useThemeStore } from "@/stores/useThemeStore.js";
import { computed } from "vue";

const themeStore = useThemeStore();
const isDark = computed(() => themeStore.currentTheme === "dark");

const toggleTheme = () => {
    themeStore.cycleTheme();
};
</script>

<template>
    <button
        class="focus-state relative inline-flex h-8 w-18 cursor-pointer items-center rounded-full bg-white shadow-xs transition-colors duration-300 dark:bg-surface-variant"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        role="switch"
        :aria-checked="isDark"
        @click="toggleTheme"
    >
        <!-- Thumb -->
        <span
            class="flex-center size-6 transform rounded-full bg-surface-variant/80 text-xs text-yellow-500 transition duration-300 dark:bg-surface-variant-dark/90"
            :class="[isDark ? 'translate-x-11 shadow-[0_2px_6px_rgba(255,255,255,0.3)]' : 'translate-x-1 shadow-sm']"
        >
            <svg
                v-if="isDark"
                xmlns="http://www.w3.org/2000/svg"
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>

            <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <circle
                    cx="12"
                    cy="12"
                    r="5"
                ></circle>
                <line
                    x1="12"
                    y1="1"
                    x2="12"
                    y2="3"
                ></line>
                <line
                    x1="12"
                    y1="21"
                    x2="12"
                    y2="23"
                ></line>
                <line
                    x1="4.22"
                    y1="4.22"
                    x2="5.64"
                    y2="5.64"
                ></line>
                <line
                    x1="18.36"
                    y1="18.36"
                    x2="19.78"
                    y2="19.78"
                ></line>
                <line
                    x1="1"
                    y1="12"
                    x2="3"
                    y2="12"
                ></line>
                <line
                    x1="21"
                    y1="12"
                    x2="23"
                    y2="12"
                ></line>
                <line
                    x1="4.22"
                    y1="19.78"
                    x2="5.64"
                    y2="18.36"
                ></line>
                <line
                    x1="18.36"
                    y1="5.64"
                    x2="19.78"
                    y2="4.22"
                ></line>
            </svg>
        </span>
    </button>
</template>

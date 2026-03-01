<script setup>
import { useThemeStore } from "@/stores/useThemeStore.js";

const themeStore = useThemeStore();
</script>

<template>
    <div class="flex flex-col gap-2">
        <span class="font-semibold">Select Theme:</span>
        <div class="flex gap-2">
            <button
                v-for="theme in themeStore.availableThemes"
                :key="theme"
                class="px-4 py-2 rounded capitalize transition-colors cursor-pointer"
                :class="themeStore.currentTheme === theme
                    ? 'bg-primary-500 text-primary-500-fg font-bold'
                    : 'bg-surface-variant text-surface-variant-fg hover:bg-surface-variant-light'"
                @click="themeStore.setTheme(theme)"
            >
                {{ theme }}
            </button>
        </div>
        <p class="text-sm text-surface-fg-low-emphasis">
            Current theme:
            <span class="font-semibold">{{ themeStore.currentTheme }}</span>
        </p>
    </div>
</template>

<style lang="scss" scoped></style>

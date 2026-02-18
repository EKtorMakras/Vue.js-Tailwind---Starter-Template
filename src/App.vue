<script setup>
import { useThemeStore } from "./stores/useThemeStore";
import BaseNotificationContainer from "@/components/base/notifications/BaseNotificationContainer.vue";

const { initTheme } = useThemeStore();

initTheme();
</script>

<template>
    <BaseNotificationContainer />
    <RouterView />
</template>

<style scoped></style>

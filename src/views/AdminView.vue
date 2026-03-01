<script setup>
import { useAuthStore } from "@/stores/useAuthStore.js";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

function handleLogout() {
    authStore.logout();
    router.push({ name: "login" });
}
</script>

<template>
    <div class="p-5">
        <h1 class="mb-5 text-2xl font-bold">
            Admin Dashboard
        </h1>
        <p class="my-2.5">
            Welcome, {{ authStore.user?.username }}!
        </p>
        <p class="my-2.5">
            Role: {{ authStore.user?.role }}
        </p>

        <div class="my-7.5 p-5 bg-surface-variant rounded-lg">
            <h2 class="mb-2.5 text-xl font-semibold text-surface-fg">
                Protected Content
            </h2>
            <p class="text-surface-fg">
                This page is only accessible to authenticated users.
            </p>
            <p class="text-surface-fg">
                It demonstrates the navigation guard in action.
            </p>
        </div>

        <button
            class="px-5 py-2.5 bg-error-500 text-error-500-fg border-none rounded cursor-pointer hover:bg-error-600 transition-colors"
            @click="handleLogout"
        >
            Logout
        </button>
    </div>
</template>

<style lang="scss" scoped></style>

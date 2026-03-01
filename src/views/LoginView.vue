<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/useAuthStore.js";
import { useRouter } from "vue-router";
import { useNotifications } from "@/composables/useNotifications.js";

const authStore = useAuthStore();
const router = useRouter();
const { showSuccess, showError } = useNotifications();

const username = ref("");
const password = ref("");

function handleLogin() {
    const success = authStore.login(username.value, password.value);

    if (success) {
        showSuccess("Login successful!");
        router.push({ name: "admin" });
    } else {
        showError("Invalid credentials. Try admin/password");
    }
}
</script>

<template>
    <div class="flex items-center justify-center min-h-screen bg-surface">
        <div class="bg-card p-10 rounded-lg shadow-lg w-full max-w-md">
            <h1 class="mb-7.5 text-center text-2xl font-bold text-surface-fg">
                Login
            </h1>
            <form @submit.prevent="handleLogin">
                <div class="mb-5">
                    <label
                        for="username"
                        class="block mb-2 font-medium text-surface-fg"
                    >Username</label>
                    <input
                        id="username"
                        v-model="username"
                        type="text"
                        placeholder="admin"
                        required
                        class="w-full px-2.5 py-2.5 border border-surface-variant rounded text-sm bg-surface text-surface-fg focus:outline-none focus:border-primary-500"
                    />
                </div>

                <div class="mb-5">
                    <label
                        for="password"
                        class="block mb-2 font-medium text-surface-fg"
                    >Password</label>
                    <input
                        id="password"
                        v-model="password"
                        type="password"
                        placeholder="password"
                        required
                        class="w-full px-2.5 py-2.5 border border-surface-variant rounded text-sm bg-surface text-surface-fg focus:outline-none focus:border-primary-500"
                    />
                </div>

                <button
                    type="submit"
                    class="w-full px-3 py-3 bg-success-500 text-success-500-fg border-none rounded text-base font-medium cursor-pointer hover:bg-success-600 transition-colors"
                >
                    Login
                </button>
            </form>

            <p class="mt-5 text-center text-surface-fg-low-emphasis text-sm">
                Hint: Use <strong>admin</strong> / <strong>password</strong>
            </p>
        </div>
    </div>
</template>

<style lang="scss" scoped></style>

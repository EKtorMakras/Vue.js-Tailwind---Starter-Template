<script setup>
import { useI18n } from "vue-i18n";
import { useLocaleStore } from "@/stores/useLocaleStore.js";
import { useNotifications } from "@/composables/useNotifications.js";
import BaseCircularLoader from "@/components/base/BaseCircularLoader.vue";
import BaseSelect from "@/components/base/BaseSelect.vue";
import ThemeSwitcher from "@/components/ThemeSwitcher.vue";
import { ref, computed } from "vue";

const { locale } = useI18n();
const { showSuccess, showError, showWarning, showInfo } = useNotifications();
const store = useLocaleStore();

const lang = ref(locale.value);
const showLoaders = ref(false);

const localeOptions = computed(() => [
    { value: "el", label: "Ελληνικά" },
    { value: "en", label: "English" },
]);

const notificationMessages = {
    success: "Operation completed successfully!",
    error: "Something went wrong!",
    warning: "Please check your input.",
    info: "This is an informational message.",
};

function changeLocale(value) {
    store.setLocale(value);
}

function toggleLoaders() {
    showLoaders.value = !showLoaders.value;
}

// Test notification functions
function testNotification(type) {
    const handlers = {
        success: () => showSuccess(notificationMessages.success),
        error: () => showError(notificationMessages.error, "Error"),
        warning: () => showWarning(notificationMessages.warning, "Warning"),
        info: () => showInfo(notificationMessages.info),
    };

    handlers[type]?.();
}
</script>

<template>
    <div class="p-10">
        <h1>Home page</h1>
        <div class="p-10 space-y-4">
            <div class="bg-primary-500 text-primary-500-fg p-4">
                Primary 500
            </div>

            <!-- Theme Switcher -->
            <ThemeSwitcher />
        </div>
        <button
            class="px-5 py-2.5 my-5 cursor-pointer bg-success-500 text-success-500-fg border-none rounded hover:bg-success-600 transition-colors"
            @click="toggleLoaders"
        >
            {{ showLoaders ? "Hide Loaders" : "Show Loaders" }}
        </button>

        <div
            v-if="showLoaders"
            class="my-7.5"
        >
            <h3 class="mb-4">
                Circular Loader Examples:
            </h3>
            <div class="flex gap-7.5 items-center">
                <BaseCircularLoader />
                <BaseCircularLoader
                    :size="60"
                    color="#ff0000"
                />
                <BaseCircularLoader
                    :size="80"
                    color="#2196f3"
                />
            </div>
        </div>

        <div class="flex gap-2.5 my-5">
            <button
                class="px-5 py-2.5 cursor-pointer bg-success-500 text-success-500-fg border-none rounded hover:bg-success-600 transition-colors"
                @click="testNotification('success')"
            >
                Success
            </button>
            <button
                class="px-5 py-2.5 cursor-pointer bg-error-500 text-error-500-fg border-none rounded hover:bg-error-600 transition-colors"
                @click="testNotification('error')"
            >
                Error
            </button>
            <button
                class="px-5 py-2.5 cursor-pointer bg-warning text-warning-fg border-none rounded transition-colors"
                @click="testNotification('warning')"
            >
                Warning
            </button>
            <button
                class="px-5 py-2.5 cursor-pointer bg-info text-info-fg border-none rounded transition-colors"
                @click="testNotification('info')"
            >
                Info
            </button>
        </div>

        <div class="p-4">
            <label class="block mb-2 font-semibold text-surface-fg">Language:</label>
            <BaseSelect
                v-model="lang"
                :options="localeOptions"
                placeholder="Select language..."
                @change="changeLocale"
            />
        </div>

        <p>{{ $t("lang") }}</p>
    </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
    modelValue: {
        type: [String, Number],
        default: "",
    },
    options: {
        type: Array,
        required: true,
        // Expected format: [{ value: 'en', label: 'English' }]
    },
    placeholder: {
        type: String,
        default: "Select option...",
    },
});

const emit = defineEmits(["update:modelValue", "change"]);

const selectedValue = computed({
    get() {
        return props.modelValue;
    },
    set(value) {
        emit("update:modelValue", value);
        emit("change", value);
    },
});
</script>

<template>
    <select
        v-model="selectedValue"
        class="px-4 py-2 rounded-lg border-2 border-surface-variant bg-surface text-surface-fg
               focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
               hover:border-surface-variant-dark transition-colors cursor-pointer
               disabled:opacity-disabled disabled:cursor-not-allowed"
    >
        <option
            v-if="placeholder"
            value=""
            disabled
        >
            {{ placeholder }}
        </option>
        <option
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            class="bg-surface text-surface-fg"
        >
            {{ option.label }}
        </option>
    </select>
</template>

<script setup>
import { useNotifications } from "@/composables/useNotifications";
import BaseNotificationItem from "./BaseNotificationItem.vue";

const { notifications } = useNotifications();
</script>

<template>
    <Teleport to="body">
        <div class="fixed bottom-5 right-5 z-9999 flex flex-col-reverse gap-2.5 pointer-events-none">
            <TransitionGroup
                enter-active-class="transition-all duration-300 ease-out"
                leave-active-class="transition-all duration-300 ease-in"
                enter-from-class="opacity-0 translate-x-[100px]"
                leave-to-class="opacity-0 translate-x-[100px]"
                move-class="transition-transform duration-300 ease-out"
            >
                <BaseNotificationItem
                    v-for="notification in notifications"
                    :key="notification.id"
                    :notification="notification"
                />
            </TransitionGroup>
        </div>
    </Teleport>
</template>

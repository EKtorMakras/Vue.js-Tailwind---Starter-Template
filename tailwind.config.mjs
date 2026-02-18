import generatedTheme from "./src/design-system/generated/tailwind-theme.generated.js";

export default {
    content: ["./index.html", "./src/**/*.{vue,js}"],
    theme: {
        extend: {
            colors: generatedTheme.colors,
            opacity: generatedTheme.opacity,
        },
    },
};

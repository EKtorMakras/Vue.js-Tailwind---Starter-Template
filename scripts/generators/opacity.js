/**
 * =========================================================
 * OPACITY GENERATOR
 *
 * Generates CSS custom properties and Tailwind config
 * for opacity tokens used in interaction states.
 * =========================================================
 */

// ---------- CSS Generation ----------

/**
 * Main CSS generator for opacity category
 */
export function generateCss(opacityTokens) {
    let css = ":root {\n";

    for (const [key, value] of Object.entries(opacityTokens)) {
        css += `  --opacity-${key}: ${value};\n`;
    }

    css += "}\n";

    return css;
}

// ---------- Tailwind Generation ----------

/**
 * Main Tailwind generator for opacity category
 */
export function generateTailwind(opacityTokens) {
    const opacity = {};

    for (const [key, _] of Object.entries(opacityTokens)) {
        opacity[key] = `var(--opacity-${key})`;
    }

    return {
        opacity,
    };
}

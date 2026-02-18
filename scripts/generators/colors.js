import chroma from "chroma-js";

/**
 * =========================================================
 * COLORS GENERATOR
 *
 * Generates CSS custom properties and Tailwind config
 * for color tokens with automatic shade generation and
 * foreground color calculation.
 * =========================================================
 */

// ---------- Helper Functions ----------

/**
 * Converts hex color to RGB channels format (space-separated)
 * Example: #038cb3 → "3 140 179"
 */
function hexToRgbChannels(hex) {
    const color = chroma(hex);
    const [r, g, b] = color.rgb();
    return `${Math.round(r)} ${Math.round(g)} ${Math.round(b)}`;
}

/**
 * Determines optimal foreground color (light or dark) based on contrast
 * Returns RGB channels in space-separated format
 */
function getForegroundRgb(hexColor, foregroundColors) {
    const bg = chroma(hexColor);
    const light = chroma(foregroundColors.light);
    const dark = chroma(foregroundColors.dark);

    const contrastWithLight = chroma.contrast(bg, light);
    const contrastWithDark = chroma.contrast(bg, dark);

    const LIGHT_BIAS = 1;
    const chosen = contrastWithLight + LIGHT_BIAS >= contrastWithDark ? light : dark;

    const [r, g, b] = chosen.rgb();
    return `${Math.round(r)} ${Math.round(g)} ${Math.round(b)}`;
}

/**
 * Generates full shade palette from a base color
 * Returns object with shade steps as keys
 */
function generateShades(name, baseColor, shadeSteps, foregroundColors) {
    const shades = {};

    for (const step of shadeSteps) {
        let color;

        if (step === 500) {
            color = baseColor;
        } else if (step < 500) {
            const factor = (500 - step) / 500;
            color = chroma(baseColor)
                .brighten(factor * 2)
                .hex();
        } else {
            const factor = (step - 500) / 500;
            color = chroma(baseColor)
                .darken(factor * 2)
                .hex();
        }

        shades[`${name}-${step}`] = {
            base: hexToRgbChannels(color),
            fg: getForegroundRgb(color, foregroundColors),
        };
    }

    return shades;
}

// ---------- CSS Generation ----------

/**
 * Generates CSS custom properties for theme-specific tokens
 * Handles both palette (shaded) and flat semantic tokens
 */
function generateThemeCss(themeObj, foregroundColors, shadeSteps) {
    let css = "";

    // Separate palette from semantic tokens
    const { palette, ...semanticTokens } = themeObj;

    // Generate shaded palette colors (if theme has palette)
    if (palette) {
        for (const [name, baseColor] of Object.entries(palette)) {
            const shades = generateShades(name, baseColor, shadeSteps, foregroundColors);

            for (const [shadeName, shadeObj] of Object.entries(shades)) {
                css += `  --${shadeName}: ${shadeObj.base};\n`;
                css += `  --${shadeName}-fg: ${shadeObj.fg};\n`;
            }
        }
    }

    // Generate flat semantic tokens
    for (const [key, hex] of Object.entries(semanticTokens)) {
        const base = hexToRgbChannels(hex);
        css += `  --${key}: ${base};\n`;

        // Only generate -fg if not already a foreground token
        if (!key.includes("-fg")) {
            const fg = getForegroundRgb(hex, foregroundColors);
            css += `  --${key}-fg: ${fg};\n`;
        }
    }

    return css;
}

/**
 * Generates CSS custom properties for shaded color palettes
 */
function generateShadedColorsCss(colorTokens) {
    const { palette, shadeSteps, foreground } = colorTokens;
    let css = "";

    for (const [name, baseColor] of Object.entries(palette)) {
        const shades = generateShades(name, baseColor, shadeSteps, foreground);

        for (const [shadeName, shadeObj] of Object.entries(shades)) {
            css += `  --${shadeName}: ${shadeObj.base};\n`;
            css += `  --${shadeName}-fg: ${shadeObj.fg};\n`;
        }
    }

    return css;
}

/**
 * Main CSS generator for colors category
 */
export function generateCss(colorTokens) {
    const { themes, foreground, shadeSteps } = colorTokens;
    let css = "";

    // Generate theme-scoped variables (dynamically iterate all themes)
    if (themes) {
        for (const [themeName, themeTokens] of Object.entries(themes)) {
            css += `:root[data-theme='${themeName}'] {\n`;
            css += generateThemeCss(themeTokens, foreground, shadeSteps);
            css += "}\n\n";
        }
    }

    // Generate base color shades
    css += ":root {\n";
    css += generateShadedColorsCss(colorTokens);
    css += "}\n";

    return css;
}

// ---------- Tailwind Generation ----------

/**
 * Collects all unique palette color names from global and theme-specific palettes
 */
function getAllPaletteNames(colorTokens) {
    const { palette, themes, shadeSteps } = colorTokens;
    const allNames = new Set();

    // Add global palette colors
    if (palette) {
        Object.keys(palette).forEach((name) => allNames.add(name));
    }

    // Add theme-specific palette colors
    if (themes) {
        Object.values(themes).forEach((theme) => {
            if (theme.palette) {
                Object.keys(theme.palette).forEach((name) => allNames.add(name));
            }
        });
    }

    return { names: Array.from(allNames), shadeSteps };
}

/**
 * Generates Tailwind color config for shaded palettes
 * Works for both global and theme-scoped palette colors
 */
function generateShadedColorsConfig(colorTokens) {
    const { names, shadeSteps } = getAllPaletteNames(colorTokens);
    const colors = {};

    for (const name of names) {
        colors[name] = {};

        for (const step of shadeSteps) {
            colors[name][step] = {
                DEFAULT: `rgb(var(--${name}-${step}) / <alpha-value>)`,
                fg: `rgb(var(--${name}-${step}-fg) / <alpha-value>)`,
            };
        }
    }

    return colors;
}

/**
 * Generates Tailwind color config for semantic theme tokens
 * Excludes palette items since they're handled separately
 */
function generateSemanticColorsConfig(colorTokens) {
    const { themes } = colorTokens;
    const colors = {};

    // Use light theme as source for all semantic token names
    const lightTheme = themes?.light || {};
    const { palette: _lightPalette, ...semanticTokens } = lightTheme;

    for (const token of Object.keys(semanticTokens)) {
        colors[token] = {
            DEFAULT: `rgb(var(--${token}) / <alpha-value>)`,
        };

        // Add foreground variant if -fg token exists
        if (!token.includes("-fg")) {
            colors[token].fg = `rgb(var(--${token}-fg) / <alpha-value>)`;
        }
    }

    return colors;
}

/**
 * Main Tailwind generator for colors category
 */
export function generateTailwind(colorTokens) {
    return {
        colors: {
            ...generateShadedColorsConfig(colorTokens),
            ...generateSemanticColorsConfig(colorTokens),
        },
    };
}

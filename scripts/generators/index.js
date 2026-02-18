/**
 * =========================================================
 * GENERATOR REGISTRY
 *
 * Central registry for all token category generators.
 * Each generator exports: { generateCss, generateTailwind }
 *
 * To add a new category:
 * 1. Create a new generator file (e.g., spacing.js)
 * 2. Export generateCss() and generateTailwind() functions
 * 3. Import and register it here
 * =========================================================
 */

import * as colorsGenerator from "./colors.js";
import * as opacityGenerator from "./opacity.js";

/**
 * Generator registry mapping category names to their generators
 * Add new generators here as you create them
 */
export const generators = {
    colors: colorsGenerator,
    opacities: opacityGenerator,
    // Future generators:
    // spacing: spacingGenerator,
    // shadows: shadowsGenerator,
    // radius: radiusGenerator,
    // typography: typographyGenerator,
};

/**
 * Gets a generator for a given category
 * Returns null if no generator exists for that category
 */
export function getGenerator(category) {
    return generators[category] || null;
}

/**
 * Returns array of all registered category names
 */
export function getRegisteredCategories() {
    return Object.keys(generators);
}

/**
 * Validates that a generator has required methods
 */
export function isValidGenerator(generator) {
    return generator && typeof generator.generateCss === "function" && typeof generator.generateTailwind === "function";
}

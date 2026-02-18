/**
 * =========================================================
 * DESIGN SYSTEM BUILD SCRIPT (MAIN)
 *
 * Category-driven architecture that dynamically processes
 * all token categories and generates output files.
 *
 * To add a new category:
 * 1. Add category to tokens.js
 * 2. Create generator in generators/
 * 3. Register in generators/index.js
 * 4. Done! This script handles it automatically.
 * =========================================================
 */

import { getRegisteredCategories } from "./generators/index.js";
import { buildCss, writeCssFile } from "./build-css.js";
import { buildTailwind, writeTailwindFile } from "./build-tailwind.js";

// ---------- Main Execution ----------

function main() {
    console.log("🎨 Building design system...\n");

    // Log registered generators
    const registered = getRegisteredCategories();
    console.log(`📦 Registered generators: ${registered.join(", ")}\n`);

    // Build CSS
    const { cssContent, processedCategories: cssCategories } = buildCss();
    writeCssFile(cssContent);
    console.log("✅ tokens.css generated");
    console.log(`   Categories: ${cssCategories.join(", ")}\n`);

    // Build Tailwind
    const { tailwindConfig, processedCategories: tailwindCategories } = buildTailwind();
    writeTailwindFile(tailwindConfig);
    console.log("✅ tailwind-theme.generated.js generated");
    console.log(`   Categories: ${tailwindCategories.join(", ")}\n`);

    console.log("🎨 Design system build complete.");
}

main();

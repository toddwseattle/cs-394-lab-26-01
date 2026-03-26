const simpleImportSort = require("eslint-plugin-simple-import-sort");
const prettier = require("eslint-plugin-prettier");
const globals = require("globals");
const tsParser = require("@typescript-eslint/parser");
const tsPlugin = require("@typescript-eslint/eslint-plugin");

// Create a clean version of the globals without whitespace in keys
const cleanGlobals = {};

// Process browser globals to remove any whitespace in keys
const cleanBrowserGlobals = {};
Object.keys(globals.browser).forEach(key => {
    const cleanKey = key.trim();
    cleanBrowserGlobals[cleanKey] = globals.browser[key];
});

// Process amd globals
const cleanAmdGlobals = {};
Object.keys(globals.amd).forEach(key => {
    const cleanKey = key.trim();
    cleanAmdGlobals[cleanKey] = globals.amd[key];
});

// Process node globals
const cleanNodeGlobals = {};
Object.keys(globals.node).forEach(key => {
    const cleanKey = key.trim();
    cleanNodeGlobals[cleanKey] = globals.node[key];
});

module.exports = [{
    ignores: ["**/node_modules/", "**/dist/", "**/*.log"],
}, {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
        "@typescript-eslint": tsPlugin,
        "simple-import-sort": simpleImportSort,
        prettier,
    },

    languageOptions: {
        globals: {
            ...cleanBrowserGlobals,
            ...cleanAmdGlobals,
            ...cleanNodeGlobals,
        },

        parser: tsParser,
        ecmaVersion: 2020,
        sourceType: "module",

        parserOptions: {
            ecmaFeatures: {
                jsx: true,
            },
        },
    },

    rules: {
        "prettier/prettier": ["error", {}, {
            usePrettierrc: true,
        }],

        "@typescript-eslint/explicit-function-return-type": "off",
        "simple-import-sort/imports": "error",
        "simple-import-sort/exports": "error",
    },
}];
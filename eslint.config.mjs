import js from "@eslint/js";
import globals from "globals";

export default [
    {
        ignores: ["node_modules/**"]
    },
    {
        files: ["site/**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",
            globals: {
                ...globals.browser,
                ...globals.es2021,
                ...globals.jquery,
                bootstrap: "readonly",
                Fuse: "readonly"
            }
        },
        rules: {
            ...js.configs.recommended.rules
        }
    }
];
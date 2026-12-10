export default [
    {
        ignores: ["node_modules/**"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                console: "readonly",
                process: "readonly",
                crypto: "readonly",
                setTimeout: "readonly",
                clearTimeout: "readonly",
                fetch: "readonly",
                AbortSignal: "readonly",
                URL: "readonly",
            },
        },
        rules: {
            "no-undef": "error",
            "no-unreachable": "error",
            "no-dupe-keys": "error",
            "no-unused-vars": ["warn", { argsIgnorePattern: "^(req|res|next|_)" }],
            "no-constant-condition": "error",
        },
    },
];

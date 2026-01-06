import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import playwright from 'eslint-plugin-playwright'
import prettier from 'eslint-config-prettier'

export default [
    // ============================
    // Ignore generated folders
    // ============================
    {
        ignores: [
            'node_modules/',
            'playwright-report/',
            'test-results/',
            'dist/',
            '.playwright/',
        ],
    },

    // ============================
    // Base JavaScript rules
    // ============================
    js.configs.recommended,

    // ============================
    // TypeScript recommended rules
    // ============================
    ...tseslint.configs.recommended,

    // ============================
    // Global TS rules (all .ts files)
    // ============================
    {
        files: ['**/*.ts'],
        rules: {
            // Logging allowed but warned (useful in debugging tests)
            'no-console': 'warn',

            // Disabled in favor of TS version
            'no-unused-vars': 'off',

            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                },
            ],

            // Good balance for automation code
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',

            // Automation-friendly
            '@typescript-eslint/no-non-null-assertion': 'off',
        },
    },

    // ============================
    // Playwright config file
    // ============================
    {
        files: ['playwright.config.ts'],
        rules: {
            'no-console': 'off',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': 'off',
        },
    },

    // ============================
    // Page Object & helpers
    // ============================
    {
        files: ['src/pages/**/*.ts', 'src/helpers/**/*.ts'],
        rules: {
            // Page Objects should not contain assertions
            'playwright/expect-expect': 'off',
        },
    },

    // ============================
    // Playwright test files
    // ============================
    {
        files: ['**/*.spec.ts', '**/*.test.ts'],
        plugins: {
            playwright,
        },
        rules: {
            ...playwright.configs.recommended,

            // === Playwright Best Practices ===
            'playwright/no-force-option': 'warn',
            'playwright/no-wait-for-timeout': 'warn',
            'playwright/prefer-web-first-assertions': 'error',
            'playwright/prefer-strict-equal': 'error',

            // Allow conditional expects in tests
            'playwright/expect-expect': 'warn',

            // Test readability
            'max-lines-per-function': 'off',
        },
    },

    // ============================
    // Disable rules conflicting with Prettier
    // ============================
    prettier,
]

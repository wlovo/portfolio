import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

// Architecture boundaries (see docs/decisions): content JSON is read only through
// the validating loader, and shared logic in src/lib never imports UI or routes.
const contentImports = {
  group: ["@/content/*", "**/content/*.json"],
  message: "Import content from @/lib/content, which validates it.",
};
const uiImports = {
  group: ["@/components/*", "@/app/*"],
  message: "src/lib is shared logic: it must not import components or routes.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Type-aware rules: catch unsafe `any`, floating promises, unnecessary
  // conditions and similar bugs that plain syntax rules can't see.
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      // Template literals with numbers are common and safe in this codebase.
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
      // Next.js needs async functions without an `await` in places such as
      // "use cache" components, next.config `headers()` and MCP tool handlers.
      "@typescript-eslint/require-await": "off",
    },
  },
  {
    // Vitest's asymmetric matchers (expect.any, expect.stringContaining) are typed `any`.
    files: ["tests/**", "e2e/**"],
    rules: { "@typescript-eslint/no-unsafe-assignment": "off" },
  },
  {
    // shadcn/ui components are vendored from the registry (docs/decisions/0009-shadcn-ui-on-base-ui.md).
    // Keep them close to upstream so `shadcn add --diff` stays readable: upstream uses `||` on
    // purpose where an empty string should fall back too.
    files: ["src/components/ui/**"],
    rules: { "@typescript-eslint/prefer-nullish-coalescing": "off", "@typescript-eslint/no-empty-function": "off" },
  },
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["src/lib/content/index.ts"],
    rules: { "no-restricted-imports": ["error", { patterns: [contentImports] }] },
  },
  {
    files: ["src/lib/**/*.ts"],
    ignores: ["src/lib/content/index.ts"],
    rules: { "no-restricted-imports": ["error", { patterns: [contentImports, uiImports] }] },
  },
  {
    files: ["src/lib/content/index.ts"],
    rules: { "no-restricted-imports": ["error", { patterns: [uiImports] }] },
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    ...tseslint.configs.disableTypeChecked,
  },
  // Formatting belongs to Prettier; turn off any rule that would fight it.
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "coverage/**", "next-env.d.ts", ".claude/skills/**"]),
]);

export default eslintConfig;

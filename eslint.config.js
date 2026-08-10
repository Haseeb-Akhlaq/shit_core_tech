import js from "@eslint/js";
import next from "eslint-config-next/core-web-vitals";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: [".next", "out", "next-env.d.ts"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
  // Next.js rules: App Router correctness, next/image and next/link usage,
  // Core Web Vitals. Also supplies the react-hooks plugin and its rules.
  ...next,
  {
    // shadcn/ui primitives and hooks are vendored generated code. Next's preset
    // pulls in eslint-plugin-react-hooks v7, whose React Compiler rules flag
    // long-standing patterns upstream (setState in an effect, Math.random in a
    // render path). Report them without failing the build — fixing them means
    // diverging from upstream shadcn.
    files: ["src/components/ui/**/*.tsx", "src/hooks/**/*.tsx"],
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
    },
  },
  // Must stay last so formatting rules win over any stylistic rules above.
  eslintPluginPrettier,
);

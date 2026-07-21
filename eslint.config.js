import nx from "@nx/eslint-plugin";
import globals from "globals";
import tsParser from "@typescript-eslint/parser";

export default [
  { ignores: ["dist/**", "node_modules/**"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "@nx": nx },
    rules: {
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          allow: [
            "^.*/vite.config\\.[jt]s$",
            "^@retail/(index\\.css|components/common/.*|features/agent-workflows/.*)$",
          ],
          depConstraints: [
            {
              sourceTag: "scope:retail",
              onlyDependOnLibsWithTags: ["scope:retail", "scope:shared"],
            },
            {
              sourceTag: "scope:supermarket",
              onlyDependOnLibsWithTags: [
                "scope:supermarket",
                "scope:retail",
                "scope:shared",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: { "@nx": nx },
    rules: {
      "@nx/enforce-module-boundaries": [
        "error",
        {
          allow: [
            "^@retail/(index\\.css|components/common/.*|features/agent-workflows/.*)$",
          ],
          depConstraints: [
            {
              sourceTag: "scope:retail",
              onlyDependOnLibsWithTags: ["scope:retail", "scope:shared"],
            },
            {
              sourceTag: "scope:supermarket",
              onlyDependOnLibsWithTags: [
                "scope:supermarket",
                "scope:retail",
                "scope:shared",
              ],
            },
          ],
        },
      ],
    },
  },
];

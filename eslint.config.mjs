import next from "eslint-config-next";

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "src/generated/**",
      "coverage/**",
      "playwright-report/**",
      "test-results/**",
      "next-env.d.ts",
    ],
  },
  ...next,
  {
    rules: {
      // Persian copy uses characters that the JSX text rule flags as entities.
      "react/no-unescaped-entities": "off",
    },
  },
];

export default config;

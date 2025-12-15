import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import pluginVue from "eslint-plugin-vue"
import pluginPrettier from "eslint-plugin-prettier"
import configPrettier from "eslint-config-prettier"

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  configPrettier, // 禁用与 Prettier 冲突的规则
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"],
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      // 将 Prettier 规则作为 ESLint 错误
      // Prettier 会自动读取 .prettierrc 配置文件
      "prettier/prettier": "error",
      // 明确禁用所有分号相关的规则，让 Prettier 完全控制
    },
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ["**/*.{ts,mts,cts}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./tsconfig.app.json",
      },
    },
  },
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".vue"],
        // 不设置 project，避免解析错误
        // Vue 文件的类型检查由 vue-tsc 处理
      },
    },
    rules: {
      // 禁用标准的 no-undef，因为 TypeScript 编译器会处理类型检查
      // 自动导入的全局变量在 auto-imports.d.ts 中定义，TypeScript 会识别它们
      "no-undef": "off",
      // 禁用组件命名规则，允许单词组件名（页面组件通常使用单词名）
      "vue/multi-word-component-names": "off",
    },
  },
]

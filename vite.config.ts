import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from "@tailwindcss/vite"
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import {fileURLToPath} from "node:url";
export default defineConfig({
  server: {
    host: true,          // 或 '0.0.0.0'
    port: 5173,          // 可指定端口
    open: false
  },
  plugins: [
    vue(),
    tailwindcss(),
    AutoImport({
      imports: [
        "vue",
        "vue-router",
        "pinia",     // 自动导入 defineStore / storeToRefs
      ],
      resolvers: [
        ElementPlusResolver(), // 自动导入 ElMessage, ElMessageBox 等
      ],
      dts: "src/types/auto-imports.d.ts",
    }),
    Components({
      resolvers: [
        IconsResolver({
          prefix: 'icon', // 图标前缀
        }),
        ElementPlusResolver(), // 自动导入 Element Plus 所有组件
      ],
      dts: "src/types/components.d.ts",
    }),
    Icons({
      autoInstall: true,
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
})

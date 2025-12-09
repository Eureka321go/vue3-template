import { defineStore } from "pinia"
import { ref } from "vue"

export interface AppState {
    version: number
    count: number
}

export const useAppStore = defineStore("app", () => {
    // --- state ---
    const version = ref<AppState["version"]>(1.0)
    const count = ref<AppState["count"]>(0)

    // --- actions ---
    const increment = () => {
        count.value++
    }

    return {
        version,
        count,
        increment
    }
})

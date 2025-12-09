<script lang="ts" setup>
const name = ref('tradingView')
import { useAppStore } from "@/stores/app"
onActivated(()=>{
  console.log("home onActivated")
})
onDeactivated(()=>{
  console.log("home onDeactivated")
})
onMounted(() => {
  ElMessage.success("已自动导入！")
  console.log(import.meta.env.VITE_API_URL);
  console.log(import.meta.env.VITE_ENV);
  console.log(import.meta.env.MODE);
})
const store = useAppStore();
</script>
<template>
  <div class="text-brand bg-amber-50"> {{name}} </div>
  <div class="button-row">

    <el-button plain>
      <icon-ep-plus class="mr-1" />
      {{store.version}}</el-button>
  </div>
</template>
<style scoped>

</style>
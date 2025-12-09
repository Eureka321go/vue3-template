<template>
  <keep-alive v-if="route.meta.keepAlive">
    <router-view></router-view>
  </keep-alive>
  <router-view v-if="!route.meta.keepAlive"></router-view>
</template>

<script setup lang="ts">
const route = useRoute();
</script>
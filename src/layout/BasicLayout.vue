<script setup lang="ts">
import Header from "../components/Header.vue";
</script>

<template>
  <div class="content">
    <Header/>
    <router-view/>
    <div class="scan-line"></div>
  </div>
</template>

<style scoped>
.scan-line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, rgba(0, 212, 255, 0.04) 30%, rgba(0, 212, 255, 0.1) 50%, rgba(0, 212, 255, 0.04) 70%, transparent 100%);
  animation: scan-line 8s linear infinite;
  pointer-events: none;
  z-index: 100;
}
</style>

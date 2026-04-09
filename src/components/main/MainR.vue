<script setup lang="ts">
import CheckCount from "./CheckCount.vue";
import DefectStatistics from "./DefectStatistics.vue";
</script>

<template>
  <div class="main_r">
    <div class="item glass-card">
      <div class="section-title">
        <h2>检测统计</h2>
      </div>
      <div class="con">
        <CheckCount/>
      </div>
    </div>
    <div class="item glass-card">
      <div class="section-title">
        <h2>缺陷分布统计（个）</h2>
      </div>
      <div class="con">
        <DefectStatistics/>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main_r {
  display: grid;
  grid-template-rows: 4fr 6fr;
  gap: 8px;
  height: 100%;
}

.item {
  padding: 8px 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.con {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
</style>

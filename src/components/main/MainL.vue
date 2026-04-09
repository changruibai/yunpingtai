<script setup lang="ts">
import ControlPanel from "./ControlPanel.vue";
import WeekDefectCount from "./WeekDefectCount.vue";
</script>

<template>
  <div class="main_l">
    <div class="item glass-card">
      <div class="section-title">
        <h2>七日内缺陷总量统计</h2>
      </div>
      <div class="con">
        <WeekDefectCount/>
      </div>
    </div>
    <div class="item glass-card">
      <div class="section-title">
        <h2>机械臂控制台</h2>
      </div>
      <div class="con">
        <ControlPanel/>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main_l {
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

<template>
  <div class="con_t">
    <p>
      检测总数：
      <span class="jyl_1">{{ statisticData.total_num }}</span>
      <b>个</b>
    </p>
  </div>
  <div class="stats-container">
    <div class="top-section">
      <div ref="chartRef" class="chart" />
      <div class="legend">
        <div class="legend-item">
          <span class="legend-color today-abnormal"></span>
          当日异常：{{ todayDefect }}
        </div>
        <div class="legend-item">
          <span class="legend-color abnormal"></span>
          总异常：{{ statisticData.defect_num }}
        </div>
        <div class="legend-item">
          <span class="legend-color normal"></span>
          正常：{{ normalCount }}
        </div>
      </div>
    </div>

    <div class="stats">
      <div>异常总占比：{{ defectRate.toFixed(2) }}%</div>
      <div>平均延时：{{ statisticData.average_prediction_time.toFixed(2) }}ms</div>
      <div>平均准确率：{{ statisticData.average_score.toFixed(2) }}%</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'
// import systemApi from '../../api/SystemApi.ts'

interface DefectStats {
  average_score: number
  average_prediction_time: number
  total_num: number
  defect_num: number
}

const statisticData = ref<DefectStats>({
  average_score: 84.62,
  average_prediction_time: 688.29,
  total_num: 2099,
  defect_num: 523
})

const todayDefect = computed(() => Math.round(statisticData.value.defect_num * 0.1))
const normalCount = computed(() => statisticData.value.total_num - statisticData.value.defect_num)
const defectRate = computed(() => (statisticData.value.defect_num / statisticData.value.total_num) * 100)

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let intervalId: number

const renderChart = () => {
  if (!chartRef.value) return
  if (!chart) chart = echarts.init(chartRef.value)

  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      // 1. 深灰色透明背景
      backgroundColor: 'rgba(4, 14, 35, 0.92)', 
      borderColor: '#00d4ff',
      borderWidth: 1,
      textStyle: {
        color: '#fff', // 白色文字
        fontSize: 14
      },
      padding: [10, 15],
      // 3. 核心自定义样式：做出青色圆点效果
      formatter: (params: any) => {
        return `
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${params.color};"></span>
            <span>${params.name}：${params.value}</span>
          </div>
        `;
      }
    },
    series: [
      // {
      //   type: 'pie',
      //   radius: ['40%', '65%'],
      //   center: ['50%', '50%'],
      //   label: { show: false },
      //   labelLine: { show: false },
      //   data: [{ value: 1, itemStyle: { color: 'rgba(0, 255, 234, 0.15)' } }],
      //   silent: true
      // },
      {
        type: 'pie',
        radius: ['55%', '80%'],
        center: ['50%', '50%'],
        label: { show: false },
        labelLine: { show: false },
        data: [
          { value: todayDefect.value, name: '当日异常', itemStyle: { color: '#ff4444' } },
          { value: statisticData.value.defect_num - todayDefect.value, name: '历史异常', itemStyle: { color: '#f59e0b' } },
          { value: normalCount.value, name: '正常', itemStyle: { color: '#00ffea' } }
        ]
      },
      /*
        南丁格尔玫瑰图，尝试过，但是版面有限并且比例悬殊。
        如果想查看效果，解除下方代码注释，注释掉上方对象即可查看效果。
      */
      // {
      //   type: 'pie',
      //   radius: [20, 100],
      //   center: ['50%', '50%'],
      //   roseType: 'area',
      //   itemStyle: {
      //     borderRadius: 5
      //   },
      //   label: { show: false },
      //   labelLine: { show: false },
      //   data: [
      //     { value: todayDefect.value, name: '当日异常', itemStyle: { color: '#FF4A00' } },
      //     { value: statisticData.value.defect_num - todayDefect.value, name: '历史异常', itemStyle: { color: '#FF9500' } },
      //     { value: normalCount.value, name: '正常', itemStyle: { color: '#00FFEA' } }
      //   ]
      // }
    ]
  })
}

const fetchStatisticData = async () => {
  renderChart()
}

onMounted(() => {
  if (chartRef.value) chart = echarts.init(chartRef.value)
  fetchStatisticData()
  intervalId = window.setInterval(fetchStatisticData, 5000)
  window.addEventListener('resize', () => chart?.resize())
})

onBeforeUnmount(() => {
  clearInterval(intervalId)
  chart?.dispose()
})
</script>

<style scoped>
.stats-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.top-section {
  display: flex;
  align-items: center;
  gap: 20px;
}
.legend {
  display: flex;
  flex-direction: column;
  color: #fff;
  font-size: 12px;
  gap: 6px;
}
.legend-item {
  display: flex;
  align-items: center;
}
.legend-color {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
}
.today-abnormal { background: #ff4444; }
.abnormal { background: #f59e0b; }
.normal { background: #00ffea; }
.chart { width: 100px; height: 100px; }
.stats { 
  color: var(--accent-teal); 
  font-size: 10px; 
  text-align: center; 
  margin-top: 4px; 
  line-height: 1.5; 
}

.con_t p {
  width: 140px;
  font-size: 8px;
  color: var(--text-primary);
  margin: 0 auto;
  text-align: center;
  background: url(/src/assets/images/main-l-2-1.png) no-repeat bottom;
}
.con_t p span {
  font-size: 14px;
  color: var(--accent-teal);
  font-weight: bold;
}
</style>
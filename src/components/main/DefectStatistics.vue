<template>
  <div class="con_t">
    <p>统计数量：<span class="jyl_1">{{ total_num }}</span><b>个</b></p>
  </div>
  <div class="defect-statistics">
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as echarts from 'echarts'
// import systemApi from "../../api/SystemApi.ts";
const total_num = ref(0)
const mockData = {
  "data": {
    "ca_shang": 301,
    "zang_wu": 235,
    "zhe_zhou": 561,
    "zhen_kong": 302,
    "zheng_chang": 773,
    "lie_bian":773
  },
  "total_num": 2172
}

// 缺陷类型映射
const DefectTypeMap: Record<string, string> = {
  ca_shang: "划痕",
  zang_wu: "脏污",
  zhe_zhou: "褶皱",
  zhen_kong: "针孔",
  zheng_chang: "正常",
  lie_bian:"裂边"
}

// 引用图表容器
const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// 图表数据结构
const chartData = {
  categories: [] as string[],
  values: [] as number[]
}

// 获取后端数据
const fetchDefectStatisticData = async () => {
  try {
    // const res = await systemApi.getTotalStatistics()
    // const rawData = res.data.data || {}
    // total_num.value = res.data.total_num

    const res = mockData
    const rawData = res.data || {}
    total_num.value = res.total_num

    chartData.categories = Object.keys(rawData).map(key => DefectTypeMap[key] || key)
    chartData.values = Object.values(rawData)

    initChart()
  } catch (e) {
    console.error('缺陷统计数据获取失败', e)
  }
}

// 初始化图表
function initChart() {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value)

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      top: 10,
      bottom: 5,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: chartData.categories,
      axisLabel: { color: 'rgba(200,210,230,0.7)', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: 'rgba(200,210,230,0.7)', fontSize: 10 },
      splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.06)' } }
    },
    series: [
      {
        name: '数量',
        type: 'bar',
        barWidth: '40%',
        data: chartData.values,
        itemStyle: {
          color: (params: any) => {
            const colorList = ['#f59e0b', '#ff4444', '#00ffea', '#00d4ff', '#0ea5e9', '#38bdf8']
            const c = colorList[params.dataIndex % colorList.length]
            return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: c },
              { offset: 1, color: c + '66' }
            ])
          },
          borderRadius: [100, 100, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          color: '#fff'
        }
      }
    ]
  }

  chartInstance.setOption(option)
}

// 图表自适应
function handleResize() {
  chartInstance?.resize()
}

let intervalId: number

onMounted(() => {
  fetchDefectStatisticData()
  intervalId = window.setInterval(fetchDefectStatisticData, 3000)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  clearInterval(intervalId)
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 150px;
}

.con_t {
  width: 100%;
  height: 33px;
  padding-top: 7px;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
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
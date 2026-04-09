<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as echarts from 'echarts'
// import systemApi from '../../api/SystemApi.ts' // 已按要求注释

const chartRef = ref<HTMLDivElement | null>(null)
const weekendData = ref<Record<string, number>>({})
let chart: echarts.ECharts | null = null
let timer: number | null = null

// 获取数据（已注释接口，使用本地模拟数据）
const fetchWeekendNum = async () => {
  try {
    // ########## 接口已注释 ##########
    // const res = await systemApi.getWeekendNum()
    // weekendData.value = res.data

    // ########## 模拟真实日期格式数据 ##########
    weekendData.value = {
      "03-24": 12,
      "03-25": 28,
      "03-26": 19,
      "03-27": 43,
      "03-28": 31,
      "03-29": 49,
      "03-30": 25
    }

    renderChart()
  } catch (e) {
    console.error('数据加载失败', e)
  }
}

// 渲染图表（仅改样式，逻辑完全不变）
const renderChart = () => {
  if (!chartRef.value) return

  const xAxisData = Object.keys(weekendData.value).reverse()
  const seriesData = Object.values(weekendData.value).reverse()

  if (!chart) {
    chart = echarts.init(chartRef.value)
  }

  const option: echarts.EChartsOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(4, 14, 35, 0.92)',
      borderColor: '#00d4ff',
      textStyle: { color: '#e0ecf7' }
    },
    grid: {
      left: '3%',
      right: '4%',
      top: 15,
      bottom: 5,
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLabel: {
        color: 'rgba(200,210,230,0.7)',
        rotate: 45,
        hideOverlap: true,
        interval: 0,
        fontSize: 10,
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(0, 212, 255, 0.18)',
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '数量',
      axisLabel: {
        color: 'rgba(160,200,230,0.7)',
        fontSize: 10,
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(0, 212, 255, 0.18)',
        },
      },
      nameTextStyle: {
        color: 'rgba(160,200,230,0.7)',
        fontSize: 10,
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(0, 212, 255, 0.06)',
        },
      },
    },
    series: [
      {
        name: '数量',
        type: 'line',
        data: seriesData,
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        lineStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: '#00d4ff' },
            { offset: 1, color: '#00ffea' }
          ]),
          width: 2,
        },
        itemStyle: {
          color: '#00d4ff',
          borderColor: '#00ffea',
          borderWidth: 1,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0, 212, 255, 0.2)' },
            { offset: 1, color: 'rgba(0, 255, 234, 0)' }
          ])
        },
        animationDuration: 1200
      },
    ],
  }

  chart.setOption(option)
  chart.resize()
}

onMounted(() => {
  fetchWeekendNum()
  timer = window.setInterval(fetchWeekendNum, 5000)

  window.addEventListener('resize', () => {
    chart?.resize()
  })
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
  chart?.dispose()
})
</script>

<template>
  <div ref="chartRef" class="chart-container" />
</template>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>
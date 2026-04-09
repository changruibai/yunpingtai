<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const scrollRef = ref<HTMLDivElement | null>(null)
let scrollTimer: number | null = null
const deviceStatus = ref<Record<string, number>>({
  iot_red: 0.0,
  iot_fan: 0.0,
  iot_yan: 0.0,
  iot_huo: 0.0,
  iot_hong: 1.0
})

const HistoryData = ref([
  { name: 0, img: "", confidence: 0.98, time: "2025-03-30 12:00:00" },
  { name: 1, img: "", confidence: 0.95, time: "2025-03-30 12:01:00" },
  { name: 2, img: "", confidence: 0.99, time: "2025-03-30 12:02:00" },
  { name: 3, img: "", confidence: 0.97, time: "2025-03-30 12:03:00" },
  { name: 4, img: "", confidence: 0.96, time: "2025-03-30 12:04:00" },
  { name: 5, img: "", confidence: 0.94, time: "2025-03-30 12:05:00" }
])

const DefectType: Record<number, string> = {
  0: "划痕", 1: "脏污", 2: "褶皱", 3: "针孔", 4: "正常", 5: "裂边"
}

const DefectTypeReason: Record<number, string> = {
  0: "表面刮擦导致",
  1: "加工过程沾染杂质",
  2: "压力不均产生褶皱",
  3: "设备穿刺导致针孔",
  4: "产品合格，无缺陷",
  5: "边缘受力开裂"
}

const open = ref<boolean>(false)

const statics = ref({
  average_score: 99.12,
  average_prediction_time: 68.45,
  total_num: 2634,
  defect_num: 891,
  temperature_value: 27.89,
  humiliate_value: 42.00,
  light_value: 106.03
})

const toggleDevice = (device: string, value: number) => {
  deviceStatus.value[device] = value
}

onMounted(() => {
  const wrapper = scrollRef.value
  if (!wrapper) return
  scrollTimer = window.setInterval(() => {
    wrapper.scrollLeft += 1
    if (wrapper.scrollLeft + wrapper.clientWidth >= wrapper.scrollWidth) {
      wrapper.scrollLeft = 0
    }
  }, 50)
})

onUnmounted(() => {
  if (scrollTimer) clearInterval(scrollTimer)
})

const showModal = () => { open.value = true }
</script>

<template>
  <div class="main_m">
    <div class="status-grid">
      <div class="status-card">
        <div class="card-row">
          <a-switch v-model:checked="deviceStatus.iot_red" size="small"
            @change="(checked: boolean) => toggleDevice('iot_red', checked ? 1 : 0)" />
          <span class="card-label">声光报警</span>
        </div>
        <div class="card-row">
          <a-switch v-model:checked="deviceStatus.iot_fan" size="small"
            @change="(checked: boolean) => toggleDevice('iot_fan', checked ? 1 : 0)" />
          <span class="card-label">风扇</span>
        </div>
      </div>

      <div class="status-card">
        <div class="card-row">
          <a-switch v-model:checked="deviceStatus.iot_hong" size="small"
            @change="(checked: boolean) => toggleDevice('iot_hong', checked ? 1 : 0)" />
          <span class="card-label">指示灯</span>
        </div>
        <div class="card-row">
          <span class="card-value cyan-val">{{ Number(statics.light_value)?.toFixed(2) }}Lux</span>
          <span class="card-label">光照传感器</span>
        </div>
      </div>

      <div class="status-card">
        <div class="card-row">
          <span v-if="deviceStatus.iot_yan === 1" class="card-value alert-value">报警</span>
          <span v-else class="card-value normal-value">正常</span>
          <span class="card-label">烟雾报警器</span>
        </div>
        <div class="card-row">
          <span v-if="deviceStatus.iot_huo === 1" class="card-value alert-value">报警</span>
          <span v-else class="card-value normal-value">正常</span>
          <span class="card-label">火焰报警器</span>
        </div>
      </div>

      <div class="status-card">
        <div class="card-row">
          <span class="card-value animated-value">{{ Number(statics.temperature_value)?.toFixed(2) }}℃</span>
          <span class="card-label">温度传感器</span>
        </div>
        <div class="card-row">
          <span class="card-value animated-value">{{ Number(statics.humiliate_value)?.toFixed(2) }}%</span>
          <span class="card-label">湿度传感器</span>
        </div>
      </div>

      <div class="status-card">
        <div class="card-row">
          <span class="card-value animated-value">5</span>
          <span class="card-label">缺陷类型(个)</span>
        </div>
        <div class="card-row">
          <span class="card-value animated-value">{{ statics.defect_num }}</span>
          <span class="card-label">缺陷总数(个)</span>
        </div>
      </div>

      <div class="status-card">
        <div class="card-row">
          <span class="card-value animated-value">{{ (Number(statics.average_score) ?? 0.997).toFixed(2) }}%</span>
          <span class="card-label">平均置信度</span>
        </div>
        <div class="card-row">
          <span class="card-value animated-value">{{ (Number(statics.average_prediction_time) ?? 35.4).toFixed(2) }}</span>
          <span class="card-label">平均检测时长(ms)</span>
        </div>
      </div>
    </div>

    <!-- 中间透出背景图的空白区域 -->
    <div class="scene-window"></div>

    <div class="recent_identify glass-card">
      <div class="section-title" style="margin-bottom: 6px">
        <h2>近期检测结果图</h2>
        <a-button ghost size="small" @click="showModal" class="video-btn">实时视频</a-button>
      </div>

      <div class="scroll-container" ref="scrollRef">
        <div class="eject" v-for="(item,index) in HistoryData" :key="index">
          <div class="infor">
            <a-image :src="item.img" style="border-radius: 8px; margin: 6px 0"/>
            <div class="detail">
              <p class="describe">
                故障：{{ DefectType[item.name] ?? '未知故障' }}
                <span v-if="index === 2" class="latest-tag">[最近更新]</span>
              </p>
              <p class="describe">
                置信度：{{ (((item.confidence || 0.997)*100).toFixed(2)) }}%
              </p>
              <p class="describe">更新时间：{{ item.time }}</p>
              <h3 class="reason-title">原因分析</h3>
              <div class="reason-text" v-html="DefectTypeReason[item.name]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <a-modal v-model:open="open" :footer="null" title="实时视频" width="820px">
    <div style="display: flex; justify-content: center; align-items: center;">
      <iframe src="http://172.16.68.111:7777/img" frameborder="0" style="width: 100%; height: 520px;" allowfullscreen></iframe>
    </div>
  </a-modal>
</template>

<style scoped>
.main_m {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 6px;
}

/* ====== 状态卡片网格 ====== */
.status-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 5px;
  flex-shrink: 0;
}

.status-card {
  background: var(--bg-card-inner);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(0, 212, 255, 0.12) !important;
  border-radius: 3px;
  padding: 8px 5px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
  position: relative;
}

.status-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.3), transparent);
}

.status-card:hover {
  transform: translateY(-1px);
  border-color: rgba(0, 212, 255, 0.3) !important;
  background: rgba(6, 22, 55, 0.5);
}

.card-row {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  width: 100%;
}

.card-value {
  font-size: 18px;
  font-weight: 600;
  color: var(--accent-cyan);
  line-height: 1.3;
  text-align: center;
}

.card-label {
  font-size: 10px;
  color: var(--text-secondary);
  text-align: center;
  line-height: 1.2;
}

.cyan-val {
  color: var(--accent-teal) !important;
  font-size: 15px !important;
}

.alert-value {
  color: #ff4444 !important;
  text-shadow: 0 0 8px rgba(255, 68, 68, 0.5);
  animation: glow-pulse 1.5s ease-in-out infinite;
}

.normal-value {
  color: #34D399 !important;
  font-size: 18px;
  text-shadow: 0 0 6px rgba(52, 211, 153, 0.25);
}

/* ====== 中间透出背景的窗口 ====== */
.scene-window {
  flex: 1;
  min-height: 0;
}

/* ====== 底部检测结果 ====== */
.recent_identify {
  flex-shrink: 0;
  height: 180px;
  display: flex;
  flex-direction: column;
  padding: 8px 10px;
  box-sizing: border-box;
}

.scroll-container {
  display: flex;
  flex-direction: row;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
  min-height: 0;
  padding-bottom: 2px;
}

.scroll-container::-webkit-scrollbar {
  display: none;
}

.eject {
  min-width: 155px;
  width: 155px;
  background: var(--bg-card-inner);
  border: 1px solid rgba(0, 212, 255, 0.1) !important;
  border-radius: 4px;
  padding: 6px 8px;
  box-sizing: border-box;
  transition: transform 0.3s ease, border-color 0.3s ease;
  flex-shrink: 0;
}

.eject:hover {
  transform: translateY(-2px);
  border-color: rgba(0, 212, 255, 0.25) !important;
}

.describe {
  font-size: 11px;
  color: var(--text-primary);
  margin: 1px 0;
}

.latest-tag {
  color: var(--accent-gold);
  margin-left: 4px;
  font-size: 10px;
  font-weight: 500;
}

.reason-title {
  color: var(--accent-teal);
  font-size: 11px;
  font-weight: 500;
  margin: 3px 0 1px;
}

.reason-text {
  font-size: 10px;
  color: rgba(200, 210, 230, 0.8);
}

h2 {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 20px;
  padding-left: 4px;
}

.video-btn {
  margin-left: auto;
  transition: all 0.3s ease;
  border-color: rgba(0, 212, 255, 0.3) !important;
  color: var(--accent-cyan) !important;
}

.video-btn:hover {
  border-color: var(--accent-cyan) !important;
  text-shadow: 0 0 6px rgba(0, 212, 255, 0.3);
}
</style>

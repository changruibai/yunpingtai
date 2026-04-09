<template>
  <div class="digital-twin-container">
    <!-- 数字孪生可视化组件 -->
    <DigitalTwinVisual 
      v-if="!loading && !errorMsg"
      :defectData="defectData" 
      :realTimeData="realTimeData"
      @refreshData="fetchDefectData"
    />
    
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-mask">
      <div class="loading-content">
        <span class="pulse-dot"></span>
        <span>数字孪生数据加载中...</span>
      </div>
    </div>
    
    <!-- 错误提示 -->
    <div v-if="errorMsg" class="error-mask">
      <div class="error-content">
        <span class="error-text">{{ errorMsg }}</span>
        <button class="refresh-btn" @click="fetchDefectData">重新加载</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
// 1. 引入类型定义
import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';

// 2. 引入开发的数字孪生可视化组件（替换为实际组件名/路径）
import DigitalTwinVisual from '@/components/DigitalTwinVisual.vue';

// 3. 定义数据类型
/** 铝片缺陷数据接口 */
interface DefectData {
  id: string;
  defectType: '脏污' | '划痕' | '褶皱' | '裂边'| '擦伤'; // 缺陷类型
  defectPosition: { x: number; y: number; z: number }; // 3D坐标
  defectArea: number; // 缺陷面积(mm²)
  detectTime: string; // 检测时间
  deviceId: string; // 设备编号
}

/** 实时监控数据接口 */
interface RealTimeData {
  onlineStatus: boolean; // 设备在线状态
  detectSpeed: number; // 检测速度(片/分钟)
  defectRate: number; // 缺陷率(%)
  updateTime: string; // 数据更新时间
}

/** 接口返回数据格式 */
interface DigitalTwinApiResponse {
  code: number;
  msg: string;
  data: {
    defectList: DefectData[];
    realTime: RealTimeData;
  };
}

// 4. 响应式数据（参考AI助手的ref风格）
const loading = ref<boolean>(true); // 加载状态
const errorMsg = ref<string>(''); // 错误提示
const defectData = ref<DefectData[]>([]); // 缺陷数据（传给可视化组件）
const realTimeData = ref<RealTimeData>({
  onlineStatus: false,
  detectSpeed: 0,
  defectRate: 0,
  updateTime: ''
}); // 实时数据
let refreshTimer: number | null = null; // 定时刷新定时器

// 5. 请求配置（参考AI助手的chatServiceConfig风格）
const digitalTwinConfig: AxiosRequestConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || '', // 环境变量（推荐）
  timeout: 10000, // 超时时间
  headers: {
    'Content-Type': 'application/json',
    // 可添加token等认证信息（参考AI助手的headers）
    'Authorization': localStorage.getItem('token') || ''
  }
};

// 6. 核心：调用数字孪生接口（参考AI助手的onRequest/onMessage逻辑）
async function fetchDefectData() {
  try {
    loading.value = true;
    errorMsg.value = '';
    
    // 构造请求参数（参考AI助手的参数格式）
    const requestParams = {
      workshopId: 'A-6', // 参赛编号相关
      deviceId: 'A6',
      // 从localStorage取值（参考AI助手的localStorage用法）
      reportType: localStorage.getItem('reportType') || 'real-time'
    };

    // 发送请求
    const response: AxiosResponse<DigitalTwinApiResponse> = await axios.post(
      '/api/digital-twin/getData', // 接口地址
      requestParams,
      digitalTwinConfig
    );

    // 处理响应（onMessage逻辑）
    const res = response.data;
    if (res.code === 200) {
      defectData.value = res.data.defectList;//字段名按接口改
      realTimeData.value = res.data.realTime;//字段名按接口改
    } else {
      errorMsg.value = res.msg || '数据加载失败';
    }
  } catch (err: any) {
    // 错误处理（异常捕获）
    errorMsg.value = err.message || '网络异常，请检查连接';
    console.error('数字孪生接口调用失败：', err);
  } finally {
    loading.value = false;
  }
}

// 7. 页面生命周期
onMounted(() => {
  // 初始加载数据
  fetchDefectData();
  console.log('数字孪生页面已加载（全屏模式）');
  
  // 定时刷新
  refreshTimer = window.setInterval(fetchDefectData, 10000);
});

// 组件卸载时清除定时器（避免内存泄漏）
onUnmounted(() => {
  if (refreshTimer) clearInterval(refreshTimer);
});
</script>

<style scoped>

.digital-twin-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #06080F 0%, #0a0e1e 100%);
  margin: 0;
  padding: 0;
  position: relative;
  overflow: hidden;
}

.loading-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(2, 12, 27, 0.8);
}

.loading-content {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #00d4ff;
  font-size: 18px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: #00d4ff;
  border-radius: 50%;
  box-shadow: 0 0 8px #00d4ff;
  animation: pulse 2s infinite;
}

.error-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(2, 12, 27, 0.8);
}

.error-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  color: #ff4d4f;
  font-size: 18px;
}

.refresh-btn {
  padding: 8px 24px;
  background: rgba(0, 212, 255, 0.06);
  border: 1px solid rgba(0, 212, 255, 0.25);
  color: #00d4ff;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.refresh-btn:hover {
  background: rgba(0, 212, 255, 0.12);
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.2);
}

@keyframes pulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(0, 212, 255, 0.6);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(0, 212, 255, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(0, 212, 255, 0);
  }
}
</style>

<!-- <template>
  <div class="digital-twin-container">
    <DigitalTwinVisual />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
// 引入页面
import DigitalTwinVisual from '@/views/DigitalTwinVisual.vue';

onMounted(() => {
  console.log("数字孪生页面加载");
});
</script>

<style scoped>
.digital-twin-container {
  width: 100vw;
  height: 100vh;
  background: #06080F;
}
</style> -->
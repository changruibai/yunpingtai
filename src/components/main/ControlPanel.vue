<script lang="ts" setup>
import {ref, computed, onMounted} from 'vue';
import {ArmRequest, ChangeConfigRequest} from "../../api/System.type.ts";
import {message} from "ant-design-vue";
import systemApi from "../../api/SystemApi.ts";

const activeKey = ref('1');
const panelIndex = ref<string>('1');
const angelValue = ref<number>(50);
const grab_position = ref<number>(100);
const release_position = ref<number>(100);
const speed = ref<number>(1300);
const time = ref<string>("8");
// const configData = ref<ParsedConfigItem[]>([])

const minValue = 1;
const maxValue = 100;

// const mockData = [{"time": "88", "speed": "1300", "grab_position": "100", "release_position": "100", "defect_name": "{\"ca_shang\": \"\u5212\u75d5\", \"zhen_kong\": \"\u9488\u5b54\", \"zang_wu\": \"\u810f\u6c61\", \"zhe_zhou\": \"\u8936\u76b1\", \"zheng_chang\": \"\u6b63\u5e38\"}"}]

const initConfig = async () => {
  try {
    const response = await systemApi.getConfig(); // 返回的是 ParsedConfigItem[] 原始数组

    const configData = response.data[0]; // 取第一项

    grab_position.value = parseInt(configData.grab_position);
    release_position.value = parseInt(configData.release_position);
    speed.value = parseInt(configData.speed);
    time.value = configData.time;
  } catch (error) {
    message.error('加载配置失败，请重试');
  }
};

onMounted(()=>{
  initConfig()
})


function decrease() {
  if (angelValue.value > minValue) {
    angelValue.value -= 1;
  }
}

function increase() {
  if (angelValue.value < maxValue) {
    angelValue.value += 1;
  }
}

// 动态关节显示文字（如：当前关节：1）
const currentJoint = computed(() => panelIndex.value);
const currentAngle = computed(() => angelValue.value);

const handleSave = async () => {
  try {
    const payload: ChangeConfigRequest = {
      grab_position: grab_position.value.toString(),
      release_position: release_position.value.toString(),
      speed: speed.value.toString(),
      time: time.value.toString()
    };
    await systemApi.changeConfig(payload);
    message.success('参数保存成功');
  } catch (error) {
    message.error('保存失败，请重试');
  }
};

const handleArm = async (type:boolean) => {
  try {
    const payload: ArmRequest = {
      id: panelIndex.value.toString(),
      angle: angelValue.value.toString(),
      switch: type.toString(),
    };
    await systemApi.useArm(payload);
    // console.log(payload)
    message.success('执行成功');
  } catch (error) {
    message.error('执行失败，请重试');
  }
};

const isUpDown = computed(() => ['2', '3', '4'].includes(panelIndex.value));
</script>


<template>
  <a-tabs v-model:activeKey="activeKey" class="custom-tabs">
    <a-tab-pane key="1" tab="手动控制">
      <div class="hand-container">
        <a-radio-group v-model:value="panelIndex" button-style="solid" class="center-radio-group">
          <a-radio-button value="1">1</a-radio-button>
          <a-radio-button value="2">2</a-radio-button>
          <a-radio-button value="3">3</a-radio-button>
          <a-radio-button value="4">4</a-radio-button>
        </a-radio-group>

        <div class="slider-with-buttons">
          <a-button type="primary" shape="circle" @click="decrease">
            {{ isUpDown ? '上' : '左' }}
          </a-button>
          <a-slider v-model:value="angelValue" :min="minValue" :max="maxValue"/>
          <a-button type="primary" shape="circle" @click="increase">
            {{ isUpDown ? '下' : '右' }}
          </a-button>
        </div>

        <span class="joint-info">
          当前关节：<strong>{{ currentJoint }}</strong>
          | 角度：<strong>{{ currentAngle }}</strong>
        </span>

        <div class="control-btn-box">
          <a-space>
            <a-button type="primary" ghost size="small" @click="handleArm(true)">抓取</a-button>
            <a-button ghost size="small" @click="handleArm(false)">释放</a-button>
          </a-space>
        </div>
      </div>
    </a-tab-pane>
    <a-tab-pane key="2" tab="参数设置">
      <div style="display: flex;flex-direction: column;gap: 3px">
        <div class="grab-position" style="display: flex;justify-content: center;align-items: center">
          <span style="color: white">抓取位置:</span>
          <a-slider v-model:value="grab_position" :min=0 :max=200 />
          <span style="color: #5EEAD4">{{ grab_position }}</span>
        </div>
        <div class="grab-position" style="display: flex;justify-content: center;align-items: center">
          <span style="color: white">释放位置:</span>
          <a-slider v-model:value="release_position" :min=0 :max=200 />
          <span style="color: #5EEAD4">{{ release_position }}</span>
        </div>
        <div class="grab-position" style="display: flex;justify-content: center;align-items: center">
          <span style="color: white">速度:</span>
          <a-slider v-model:value="speed" :min=0 :max=2000 />
          <span style="color: #5EEAD4">{{ speed }}</span>
        </div>
        <div style="display: flex;flex-direction: row;gap: 10px;justify-content: center;align-items: center">
          <a-input v-model:value="time" prefix="抓取延时:" suffix="秒" />

          <a-button ghost size="small" @click="handleSave">保存参数</a-button>
        </div>
      </div>

    </a-tab-pane>
  </a-tabs>
</template>

<style scoped>
.control-btn-box {
  display: flex;
  align-items: center;
  justify-content: center;
}

.custom-tabs :deep(.ant-tabs-tab) {
  color: var(--text-secondary);
  font-size: 12px;
}

.custom-tabs :deep(.ant-tabs-tab-active .ant-tabs-tab-btn) {
  color: var(--accent-teal) !important;
}

.custom-tabs :deep(.ant-tabs-ink-bar) {
  background: linear-gradient(90deg, var(--accent-cyan), var(--accent-teal)) !important;
}

.hand-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 8px;
}

.center-radio-group {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
}

.center-radio-group :deep(.ant-radio-button-wrapper) {
  padding: 6px 14px;
  font-size: 13px;
  min-width: 44px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(6, 18, 48, 0.6);
  color: var(--text-secondary);
  border: 1px solid rgba(0, 212, 255, 0.12);
}

.center-radio-group :deep(.ant-radio-button-wrapper-checked) {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(0, 255, 234, 0.15)) !important;
  color: #ffffff !important;
  border-color: rgba(0, 212, 255, 0.4) !important;
}

/* 修复按钮左右边框不清晰 */
.center-radio-group :deep(.ant-radio-button-wrapper:not(:first-child)) {
  margin-left: 0;
  border-left: none;
}

.center-radio-group :deep(.ant-radio-button-wrapper:not(:first-child)::before) {
  background-color: transparent !important;
}

.slider-with-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

:deep(.ant-slider) {
  flex: 1;
  min-width: 0;
}

:deep(.ant-slider .ant-slider-rail) {
  background-color: rgba(0, 212, 255, 0.1);
}

:deep(.ant-slider .ant-slider-track) {
  background: linear-gradient(90deg, var(--accent-cyan), var(--accent-teal)) !important;
}

:deep(.ant-slider .ant-slider-handle::after) {
  box-shadow: 0 0 4px rgba(0, 212, 255, 0.5) !important;
}

.joint-info {
  display: block;
  text-align: center;
  margin-top: 4px;
  margin-bottom: 4px;
  color: var(--text-secondary);
  font-size: 11px;
}

.joint-info strong {
  color: var(--accent-teal);
}

:deep(.ant-input-affix-wrapper) {
  background-color: rgba(0, 212, 255, 0.06);
  border: 1px solid rgba(0, 212, 255, 0.18);
  color: white;
}

:deep(.ant-input) {
  background-color: transparent;
  color: white;
  font-weight: bold;
}
</style>

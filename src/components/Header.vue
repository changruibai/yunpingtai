<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AgentChat from "./AgentChat.vue";
import { Image, Space } from 'ant-design-vue';
import assistant_icon from '../assets/icon/assistant.png'

const currentTime = ref<string>('');
let timer: number | undefined;

const route = useRoute();
const router = useRouter();

const menuItems = [
  { text: '数字孪生', icon: '/src/assets/icon/home.png', path: '/' },
  { text: '参赛编号：A-6-A6', icon: '', path: '' }
];

const selectedIndex = ref<number>(0);

function updateDateTime() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const MM = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  currentTime.value = `${yyyy}-${MM}-${dd} ${hh}:${mm}:${ss}`;
}

function updateSelectedIndex() {
  const idx = menuItems.findIndex(item => item.path === route.path);
  selectedIndex.value = idx >= 0 ? idx : 0;
}

function selectMenu(index: number) {
  router.push(menuItems[index].path);
}

onMounted(() => {
  updateDateTime();
  timer = window.setInterval(updateDateTime, 1000);
  updateSelectedIndex();
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});

watch(() => route.path, updateSelectedIndex);

const agentChatRef = ref<InstanceType<typeof AgentChat> | null>(null);

function handleOpenChat() {
  agentChatRef.value?.openChat();
}
</script>

<template>
  <div class="header">
    <div class="header_l">
      <div class="time-block">
        <span class="time-text">{{ currentTime }}</span>
      </div>
      <ul class="nav-list">
        <li v-for="(item, index) in menuItems" :key="index"
            :class="{ sel_li: selectedIndex === index }"
            @click="selectMenu(index)">
          <a>
            <img v-show="item.icon" :src="item.icon" alt="">
            <span>{{ item.text }}</span>
          </a>
        </li>
      </ul>
    </div>

    <div class="header_m">
      <div class="title-decor left-decor">
        <span class="dot"></span>
        <span class="line"></span>
      </div>
      <h1 class="main-title">圆形铝片表面缺陷人工智能检测系统</h1>
      <div class="title-decor right-decor">
        <span class="line"></span>
        <span class="dot"></span>
      </div>
      <div class="title-bar"></div>
    </div>

    <div class="header_r">
      <ul class="nav-list">
        <li class="agent-btn" @click="handleOpenChat">
          <a>
            <Space>
              <Image :src="assistant_icon" width="18px" :preview="false"/>
              <span class="agent-text">AI 助手</span>
            </Space>
          </a>
        </li>
        <li class="admin-block">
          <span class="admin-icon">⊞</span>
          <span>Admin</span>
        </li>
      </ul>
    </div>

    <AgentChat ref="agentChatRef" />
  </div>
</template>

<style scoped>
.header {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  align-items: center;
  animation: fade-in-up 0.6s ease-out both;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(0, 212, 255, 0.08);
  background: linear-gradient(180deg, rgba(4, 14, 32, 0.9) 0%, transparent 100%);
}

.header_l, .header_r {
  min-width: 320px;
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
  flex-shrink: 0;
}

.header_r {
  justify-content: flex-end;
}

.time-block {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.time-text {
  color: rgba(160, 200, 230, 0.8);
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-shrink: 0;
}

.nav-list li {
  padding: 4px 10px;
  height: 28px;
  cursor: pointer;
  display: flex;
  align-items: center;
  border: 1px solid transparent;
  border-radius: 2px;
  transition: all 0.3s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.nav-list li:hover {
  border-color: rgba(0, 212, 255, 0.2);
  background: rgba(0, 212, 255, 0.05);
}

.nav-list li.sel_li {
  border-color: rgba(0, 212, 255, 0.35);
  background: rgba(0, 212, 255, 0.08);
}

.nav-list li a {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-list li a img {
  width: 13px;
  height: 13px;
}

.nav-list li a span {
  font-size: 12px;
  color: rgba(160, 200, 230, 0.7);
  transition: color 0.3s ease;
}

.nav-list li.sel_li a span,
.nav-list li:hover a span {
  color: var(--accent-cyan);
}

/* ====== Title Center ====== */
.header_m {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  gap: 10px;
}

.main-title {
  font-size: 17px;
  font-weight: 600;
  color: #fff;
  text-align: center;
  margin: 0;
  letter-spacing: 4px;
  text-shadow: 0 0 12px rgba(0, 212, 255, 0.3), 0 0 30px rgba(0, 255, 234, 0.1);
  white-space: nowrap;
}

.title-decor {
  display: flex;
  align-items: center;
  gap: 6px;
}

.title-decor .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-gold);
  box-shadow: 0 0 6px rgba(245, 158, 11, 0.5);
  animation: title-dot-pulse 2.5s ease-in-out infinite;
}

.title-decor .line {
  width: 50px;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-cyan), transparent);
  border-radius: 1px;
}

.right-decor .line {
  background: linear-gradient(270deg, var(--accent-cyan), transparent);
}

.title-bar {
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 180px;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--accent-cyan), var(--accent-teal), var(--accent-cyan), transparent);
  border-radius: 2px;
  opacity: 0.6;
}

/* ====== Admin Block ====== */
.admin-block {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: rgba(160, 200, 230, 0.7);
  cursor: default;
  white-space: nowrap;
  flex-shrink: 0;
}

.admin-icon {
  color: var(--accent-cyan);
  font-size: 14px;
}

/* ====== Agent Button ====== */
.agent-btn {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.agent-btn:hover {
  border-color: rgba(0, 255, 234, 0.3) !important;
  background: rgba(0, 255, 234, 0.06) !important;
}

.agent-text {
  color: var(--accent-teal) !important;
  font-weight: 600;
  font-size: 12px !important;
  transition: text-shadow 0.3s ease, color 0.3s ease;
}

.agent-btn:hover .agent-text {
  color: #ffffff !important;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
}
</style>

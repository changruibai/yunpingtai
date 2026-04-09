<script setup lang="ts">
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import MainL from '../components/main/MainL.vue';
import MainM from '../components/main/MainM.vue';
import MainR from '../components/main/MainR.vue';
import sceneBg from '../assets/images/img.png';

const mainRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!mainRef.value) return
  const panels = mainRef.value.querySelectorAll('.panel-col')
  gsap.fromTo(panels,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out',
    }
  )
})
</script>

<template>
  <div class="main" ref="mainRef">
    <!-- 全屏透视背景层 -->
    <div class="scene-backdrop">
      <div class="scene-perspective">
        <img :src="sceneBg" alt="" class="scene-img" />
      </div>
      <!-- 四边消融渐变 -->
      <div class="fade-edge fade-top"></div>
      <div class="fade-edge fade-bottom"></div>
      <div class="fade-edge fade-left"></div>
      <div class="fade-edge fade-right"></div>
      <!-- 扫描光线 -->
      <div class="scene-scan"></div>
      <!-- 底部地面光 -->
      <div class="scene-ground-glow"></div>
    </div>

    <!-- 数据面板浮在背景上方 -->
    <div class="panel-col panel-left">
      <MainL/>
    </div>
    <div class="panel-col panel-center">
      <MainM/>
    </div>
    <div class="panel-col panel-right">
      <MainR/>
    </div>
  </div>
</template>

<style scoped>
.main {
  width: 100%;
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 280px 1fr 280px;
  gap: 8px;
  padding: 4px 2px 4px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

.panel-col {
  opacity: 0;
  min-height: 0;
  min-width: 0;
  position: relative;
  z-index: 2;
}

/* ====== 全屏透视背景 ====== */
.scene-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.scene-perspective {
  position: absolute;
  top: -5%;
  left: 5%;
  right: 5%;
  bottom: -10%;
  perspective: 1000px;
  perspective-origin: 50% 30%;
}

.scene-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: rotateX(30deg) scale(1.15);
  transform-origin: 50% 55%;
  filter: brightness(0.85) contrast(1.1) saturate(1.2);
  border-radius: 8px;
}

/* 四边消融 —— 图像边缘融入深色背景 */
.fade-edge {
  position: absolute;
  pointer-events: none;
  z-index: 1;
}

.fade-top {
  top: 0;
  left: 0;
  right: 0;
  height: 30%;
  background: linear-gradient(180deg,
    rgba(4, 10, 24, 1) 0%,
    rgba(4, 10, 24, 0.7) 30%,
    rgba(4, 10, 24, 0.2) 60%,
    transparent 100%);
}

.fade-bottom {
  bottom: 0;
  left: 0;
  right: 0;
  height: 35%;
  background: linear-gradient(0deg,
    rgba(4, 10, 24, 1) 0%,
    rgba(4, 10, 24, 0.75) 30%,
    rgba(4, 10, 24, 0.2) 60%,
    transparent 100%);
}

.fade-left {
  top: 0;
  bottom: 0;
  left: 0;
  width: 22%;
  background: linear-gradient(90deg,
    rgba(4, 10, 24, 0.95) 0%,
    rgba(4, 10, 24, 0.5) 50%,
    transparent 100%);
}

.fade-right {
  top: 0;
  bottom: 0;
  right: 0;
  width: 22%;
  background: linear-gradient(270deg,
    rgba(4, 10, 24, 0.95) 0%,
    rgba(4, 10, 24, 0.5) 50%,
    transparent 100%);
}

/* 扫描光线 */
.scene-scan {
  position: absolute;
  top: 0;
  left: -60%;
  width: 40%;
  height: 100%;
  background: linear-gradient(90deg,
    transparent 0%,
    rgba(0, 212, 255, 0.02) 30%,
    rgba(0, 212, 255, 0.06) 50%,
    rgba(0, 212, 255, 0.02) 70%,
    transparent 100%);
  animation: bg-sweep 8s linear infinite;
  z-index: 2;
  pointer-events: none;
}

@keyframes bg-sweep {
  0%   { left: -40%; }
  100% { left: 140%; }
}

/* 底部反射光 */
.scene-ground-glow {
  position: absolute;
  bottom: 0;
  left: 20%;
  right: 20%;
  height: 40px;
  background: radial-gradient(ellipse at center,
    rgba(0, 212, 255, 0.12) 0%,
    rgba(0, 212, 255, 0.04) 50%,
    transparent 80%);
  filter: blur(10px);
  z-index: 2;
  animation: glow-breathe 4s ease-in-out infinite;
}

@keyframes glow-breathe {
  0%, 100% { opacity: 0.5; }
  50%      { opacity: 1; }
}
</style>

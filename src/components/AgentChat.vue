<script setup lang="ts">
import {ref} from 'vue';
import {
  type SSEChunkData,      // SSE流数据接口
  type AIMessageContent,  // AI消息内容
  type ChatMessagesData,  // 聊天消息数据
  type ChatServiceConfig, // 聊天服务配置
  type TdChatbotApi,      // TDesign聊天机器人API
} from '@tdesign-vue-next/chat';

const visible = ref(false);
const chatRef = ref<TdChatbotApi | null>(null);

function openChat() {
  visible.value = true;
}

defineExpose({openChat});

const defaultMessages: ChatMessagesData[] = [
  {
    id: 'welcome',
    role: 'assistant',
    status: 'complete',
    content: [
      {
        type: 'text',
        data: '你好！我是铝材检测 AI 助手，有什么可以帮你的吗？',
      },
      {
        type: 'suggestion',
        status: 'complete',
        data: [
          {
            title: '铝片出现裂边通常是因为什么？',
            prompt: '铝片出现裂边通常是因为什么？',
          },
            {
            title: '给我一份最新检测结果报告',
            prompt: '给我一份最新检测结果报告',
          },
        ],
      },
    ],
  },
];

const chatServiceConfig: ChatServiceConfig = {
  endpoint: '/askAgent',
  stream: true,
  onMessage: (chunk: SSEChunkData): AIMessageContent => {
    const {...rest} = chunk.data as any;
    return {
      type: 'markdown',
      data: rest?.msg || '',
    };
  },

  onRequest: (params) => ({
    body: JSON.stringify({
      query: params.prompt,
      defect:localStorage.getItem('reportDefect')
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  }),
};

const messageProps = {
  assistant: {
    handleActions: {
      suggestion: ({content}: any) => {
        chatRef.value?.addPrompt(content.prompt);
      },
    },
  },
};

function closeChat() {
  visible.value = false;
}
</script>

<template>
  <teleport to="body">
    <transition name="tech-fade">
      <div v-if="visible" class="tech-modal-mask" @click.self="closeChat">

        <div class="tech-modal-window">
          <div class="corner-border top-left"></div>
          <div class="corner-border bottom-right"></div>

          <div class="tech-modal-header">
            <div class="header-title">
              <span class="pulse-dot"></span>
              小智 AI 助手
            </div>
            <button class="close-btn" @click="closeChat">×</button>
          </div>

          <div class="tech-modal-body">
            <t-chatbot
                ref="chatRef"
                class="custom-chatbot"
                :message-props="messageProps"
                :default-messages="defaultMessages"
                :chat-service-config="chatServiceConfig"
            />
          </div>
        </div>

      </div>
    </transition>
  </teleport>
</template>

<style scoped>

:deep(t-chatbot) {
  --td-chat-input-background: #040a18;
  --td-chat-input-content-default-border: #0c1a35;
  --td-chat-item-suggestion-background: rgba(6, 22, 52, 0.7);
  --td-chat-item-suggestion-color: #00d4ff;
  --td-chat-md-font: #b0d8f0;
  --td-chat-item-user-text-color: #00d4ff;
  --td-text-color-primary: #00d4ff;
}


.tech-modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(2, 12, 27, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.tech-modal-window {
  width: 70vw;
  height: 80vh;
  background: linear-gradient(135deg, #060e22 0%, #040a18 100%);
  border: 1px solid rgba(0, 212, 255, 0.2);
  box-shadow: 0 0 40px rgba(0, 212, 255, 0.08);
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp 0.4s ease-out;
}

.tech-modal-header {
  padding: 16px 24px;
  background: rgba(0, 212, 255, 0.03);
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title {
  color: #00d4ff;
  font-size: 18px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.35);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: #00d4ff;
  border-radius: 50%;
  box-shadow: 0 0 8px #00d4ff;
  animation: pulse 2s infinite;
}

.close-btn {
  background: transparent;
  border: none;
  color: rgba(0, 212, 255, 0.35);
  font-size: 28px;
  cursor: pointer;
  transition: color 0.3s;
}

.close-btn:hover {
  color: #00d4ff;
}

.tech-modal-body {
  flex: 1;
  padding: 20px;
  overflow: hidden;
}

.custom-chatbot {
  height: 100%;
  --td-chat-bg-color: transparent;
  --td-chat-input-bg-color: rgba(2, 12, 27, 0.8);
  --td-chat-bubble-bg-assistant: rgba(20, 25, 60, 0.4);
  --td-chat-text-color-primary: #ffffff;
  border: none !important;
}

:deep(.t-chat__message-content) {
  background: rgba(6, 22, 52, 0.5) !important;
  border: 1px solid rgba(0, 212, 255, 0.1);
  color: #e0ecf7 !important;
}

.corner-border {
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid #00d4ff;
}

.top-left {
  top: 0;
  left: 0;
  border-right: none;
  border-bottom: none;
}

.bottom-right {
  bottom: 0;
  right: 0;
  border-left: none;
  border-top: none;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

.tech-fade-enter-active, .tech-fade-leave-active {
  transition: opacity 0.3s;
}

.tech-fade-enter-from, .tech-fade-leave-to {
  opacity: 0;
}
</style>

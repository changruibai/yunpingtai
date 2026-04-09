<template>
<div style="background-color: blue;">
  <p style="color: aliceblue;margin: 100px;">111111</p>
</div>
  <!-- <div class="user-management-page">
    <div class="header-section">
      <h1 class="page-title">用户管理</h1>
      <a-input-search
          v-model:value="searchQuery"
          placeholder="搜索用户..."
          class="apple-search-input"
          @search="onSearch"
      />
    </div>

    <div class="user-list-container">
      <transition-group name="list" tag="div" class="user-list-grid">
        <div v-for="user in filteredUsers" :key="user.id" class="user-card-wrapper">
          <div class="user-card">
            <div class="user-info">
              <a-avatar :src="user.avatar" :size="50" class="user-avatar" />
              <div class="text-info">
                <h3 class="user-name">{{ user.name }}</h3>
                <p class="user-email">{{ user.email }}</p>
              </div>
            </div>
            <div class="actions">
              <a-button type="link" class="action-button-link">编辑</a-button>
              <a-button type="link" danger class="action-button-link">删除</a-button>
            </div>
          </div>
        </div>
      </transition-group>

      <a-empty v-if="filteredUsers.length === 0" description="没有找到匹配的用户" class="empty-state" />
    </div> -->
  <!-- </div> -->
</template>

<script setup>
import { ref, computed } from 'vue';
import { InputSearch as AInputSearch, Avatar as AAvatar, Button as AButton, Empty as AEmpty } from 'ant-design-vue';

// 模拟的用户数据
const users = ref([
  { id: 1, name: 'John Appleseed', email: 'john.a@example.com', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Jane Appleseed', email: 'jane.a@example.com', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Steve Jobs', email: 's.jobs@apple.com', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Tim Cook', email: 't.cook@apple.com', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: 5, name: 'Jony Ive', email: 'j.ive@apple.com', avatar: 'https://i.pravatar.cc/150?img=5' },
]);

const searchQuery = ref('');

const filteredUsers = computed(() => {
  if (!searchQuery.value) {
    return users.value;
  }
  const query = searchQuery.value.toLowerCase();
  return users.value.filter(user =>
      user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
  );
});

const onSearch = (value) => {
  console.log('Search:', value);
  // 实际项目中可以在这里触发 API 请求
};
</script>

<style scoped>
/* 全局变量，方便管理主题色 */
:root {
  --background-color: #f0f2f5;
  --card-background: rgba(255, 255, 255, 0.7);
  --border-color: rgba(0, 0, 0, 0.05);
  --shadow-light: 0 1px 2px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(0, 0, 0, 0.08);
  --text-primary: #3c3c3c;
  --text-secondary: #6c6c6c;
  --button-primary: #007aff; /* Apple Blue */
}

/* 页面和字体基础样式 */
.user-management-page {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
  box-sizing: border-box;
  background-color: var(--background-color);
  min-height: 100vh;
  padding: 40px 20px;
}

.header-section {
  max-width: 900px;
  margin: 0 auto 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.page-title {
  font-size: 2.2em;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

/* 搜索框样式 */
.apple-search-input {
  width: 250px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(8px);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.05);
  border: none;
  transition: all 0.2s ease;
}

.apple-search-input:hover {
  background-color: rgba(255, 255, 255, 0.8);
}

.apple-search-input ::v-deep(.ant-input) {
  background: transparent;
  color: var(--text-primary);
  font-size: 16px;
  padding: 8px 12px;
}

.apple-search-input ::v-deep(.ant-input-suffix .anticon-search) {
  color: var(--text-secondary);
}

/* 用户列表容器 */
.user-list-container {
  max-width: 900px;
  margin: 0 auto;
}

.user-list-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

/* 用户卡片样式 */
.user-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-radius: 14px;
  background: var(--card-background);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-light);
  backdrop-filter: blur(8px);
  transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.user-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  flex-grow: 1;
}

.user-avatar {
  margin-right: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.text-info {
  min-width: 0;
}

.user-name {
  margin: 0;
  font-size: 1.1em;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-email {
  margin: 0;
  font-size: 0.9em;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.actions {
  display: flex;
  gap: 8px;
  margin-left: 20px;
}

.action-button-link {
  font-weight: 500;
  color: var(--button-primary);
}

/* 过渡动画 */
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
.list-move {
  transition: transform 0.5s ease;
}

/* 空状态 */
.empty-state {
  margin-top: 50px;
}

/* 响应式设计：移动端优化 */
@media (max-width: 768px) {
  .header-section {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .page-title {
    font-size: 1.8em;
  }
  .apple-search-input {
    width: 100%;
  }
  .user-list-grid {
    grid-template-columns: 1fr;
  }
  .user-card {
    flex-direction: column;
    align-items: flex-start;
  }
  .user-info {
    width: 100%;
    margin-bottom: 16px;
  }
  .actions {
    width: 100%;
    justify-content: space-between;
    margin-left: 0;
  }
}
</style>

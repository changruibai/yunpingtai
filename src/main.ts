import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import axios from "./utils/ApiConfig";
import router from "./router";
import TDesignChat from '@tdesign-vue-next/chat'; // 引入chat组件
import 'tdesign-vue-next/es/style/index.css'; // 引入少量全局样式变量
const app = createApp(App);
app.use(Antd)
app.use(router)
app.use(TDesignChat);
app.config.globalProperties.$axios = axios;
app.mount('#app')

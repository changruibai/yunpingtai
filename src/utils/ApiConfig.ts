// src/axios.ts
import axios, {AxiosInstance} from 'axios';

// 创建 Axios 实例
const instance: AxiosInstance = axios.create({
    baseURL: 'http://172.16.68.111:7777',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 新增端口 8899 的实例
const api8899: AxiosInstance = axios.create({
    baseURL: 'http://172.16.68.111:8899',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 请求拦截器
// instance.interceptors.request.use(
//     (config) => {
//         // 在请求发送之前做点什么
//         // 比如添加 token 等
//         // const token = localStorage.getItem('token');
//         // if (token) {
//         //   config.headers.Authorization = `Bearer ${token}`;
//         // }
//         return config;
//     },
//     (error) => {
//         return Promise.reject(error);
//     }
// );
//
// 响应拦截器
// instance.interceptors.response.use(
//     (response) => {
//         // 对响应数据做点什么
//         console.log(response);
//         return response.data;
//     },
//     (error) => {
//         // 对响应错误做点什么
//         return Promise.reject(error);
//     }
// );

export default {
    instance,
    api8899
};

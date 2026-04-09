<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { message } from "ant-design-vue";
const router = useRouter()
// 表单数据
const username = ref("")
const password = ref("")
// 登录函数
const handleLogin = () => {
if (username.value === "admin" && password.value === "123456") {
message.success("登录成功")
router.push("/index")
} else {
message.error("账号或密码错误，请重试！")
}
}
</script>
<template>
<div class="loginBody">
<div class="loginBodyLeft wow fadeInLeft" data-wow-delay="0.3s">
<img src="/src/assets/images/login_bg_3.png" alt="">
</div>
<div class="loginBodyCenter">
<div class="shuzibg"></div>
<div class="loginTitle wow fadeInDown" style="text-align: center;">
<p>基于汽车零部件圆形铝片<br/>表面缺陷人工智能检测系统</p>
</div>
<div class="loginR wow fadeInRight">
<div class="loginInner">
<div class="loginTitle2 wow fadeInDown" data-wow-delay="0.8s">参赛编号：A-6-A6</div>
<div class="loginInput wow fadeInLeft" data-wow-delay="1.2s">
<div class="icon"><img src="/src/assets/icon/account_icon.png" alt=""></div>
<input type="text" v-model="username" placeholder="请输入账号">
</div>
<div class="loginInput wow fadeInLeft" data-wow-delay="1.5s">
<div class="icon"><img src="/src/assets/icon/pwd_icon.png" alt=""></div>
<input placeholder="密码" v-model="password" type="password">
</div>
<div class="loginBut cur wow fadeInUp" data-wow-delay="2.1s" @click="handleLogin">
<span>登录</span>
</div>
</div>
</div>
</div>
<div class="bolang" style="bottom: 0"></div>
</div>
</template>
<style scoped>
.bolang {
position: fixed;
bottom: 0;
width: 100%;
height: 350px;
background: url(/src/assets/images/login_bottom.png) no-repeat;
background-size: 100% 100%;
pointer-events: none;
animation: pieMove 2s ease-in 0s infinite alternate;
}
.loginBody {
background: url(/src/assets/images/login_bg.png) center center no-repeat;
width: 100%;
height: 100%;
position: fixed;
background-size: 100% 100%;
display: flex;
justify-content: center;
align-items: center;
flex-wrap: nowrap;
flex-direction: row;
align-content: flex-start
}
.loginBody .loginBodyLeft {
width: 50%;
position: relative;
height: 100%
}
.loginBody .shuzibg {
background: url(/src/assets/images/login_bg_2.png) no-repeat;
background-size: contain;
width: 100%;
height: 100%;
position: absolute;
opacity: .6;
z-index: -1
}
.loginBody .loginBodyCenter {
width: 50%;
position: relative;
height: 100%;
display: flex;
justify-content: center;
align-items: center;
flex-wrap: nowrap;
flex-direction: column;
align-content: flex-start;
z-index: 10
}
.loginBody .loginBodyCenter .loginR {
width: 550px;
background: rgba(0, 212, 255, .04);
display: flex;
min-height: 400px;
justify-content: flex-start;
border: .01042rem solid rgba(0, 212, 255, 0.2);
align-items: center;
flex-wrap: nowrap;
flex-direction: column;
padding-bottom: .3125rem;
align-content: flex-start;
position: relative
}
.loginBody .loginBodyCenter .loginR .loginInput {
width: 100%;
display: flex;
justify-content: flex-start;
align-items: center;
flex-wrap: nowrap;
background: rgba(4, 14, 40, .5);
flex-direction: row;
margin-bottom: 15px;
align-content: flex-start;
position: relative;
height: 40px;
border: 1px solid rgba(0, 212, 255, .18)
}
.loginBody .loginBodyCenter .loginR .loginInput .icon {
display: flex;
justify-content: center;
align-items: center;
flex-wrap: nowrap;
flex-direction: row;
align-content: flex-start;
width: 35px
}
.loginBody .loginBodyCenter .loginR .loginInput .icon img {
width: 20px
}
.loginBody .loginBodyCenter .loginR .loginInput input {
width: 100%;
background: none;
position: relative;
border: none;
color: #fff;
outline: none;
font-size: 16px;
}
.loginBody .loginBodyCenter .loginR .loginInput input::-webkit-input-placeholder {
color: #fff
}
.loginBody .loginBodyCenter .loginR .loginInput input::-moz-placeholder {
color: #fff
}
.loginBody .loginBodyCenter .loginR .loginInput input:-moz-placeholder {
color: #fff
}
.loginBody .loginBodyCenter .loginR .loginInput input:-ms-input-placeholder {
color: #fff
}
.loginBody .loginBodyCenter .loginR .loginInner {
width: 500px
}
.loginBody .loginBodyCenter .loginR .loginInner .loginTitle2 {
font-weight: 400;
color: var(--accent-cyan);
font-size: 28px;
height: 150px;
display: flex;
justify-content: center;
align-items: center;
flex-wrap: nowrap;
flex-direction: row;
align-content: flex-start
}
.loginBody .loginBodyCenter .loginR .loginBut {
width: 500px;
height: 45px;
margin-top: 45px;
font-size: 20px;
font-weight: 400;
color: #fff;
background: linear-gradient(135deg, #0ea5e9, #0284c7);
background-size: 100% 100%;
display: flex;
justify-content: center;
align-items: center;
flex-wrap: nowrap;
flex-direction: row;
align-content: flex-start;
cursor: pointer;
letter-spacing: 15px;
text-indent: 15px;
}
.loginTitle {
display: flex;
justify-content: center;
align-items: flex-start;
flex-wrap: nowrap;
flex-direction: row;
align-content: flex-start;
}
.loginTitle p {
font-size: 40px;
font-weight: 400;
color: var(--accent-cyan);
margin-bottom: 36px;
background: linear-gradient(90deg, #00d4ff 0%, #00ffea 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent
}
@keyframes pieMove {
from {
transform: translateY(15px)
}
to {
transform: translateY(0)
}
}
</style>
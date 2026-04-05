<template>
    <div class="login-box">
        <div class="box">
            <!-- 左边 -->
            <div class="left">

            </div>
            <!-- 右边 -->
            <div class="right">
                <div class="title">
                    <h2>登录</h2>
                </div>
                <form   @submit.prevent="handleLogin">
                    <input class="item" type="text" v-model="form.username" placeholder="用户名">
                    <input class="item" type="password" v-model="form.password" placeholder="密码">
                    <input class="item btn" type="submit" value="登录">
                </form>
            </div>
        </div>
    </div>
</template>

<script setup >
import axios from 'axios';
import { onMounted, ref } from 'vue';
const request = axios.create({
    baseURL: 'http://localhost:3000', // 统一接口前缀
    timeout: 5000, // 请求超时时间
    headers: {
        'Content-Type': 'application/json'
    }
});
const form = ref({
    username: '',
    password: ''
});
const userList = ref([]);
const handleLogin = async () => {
    // 基础校验
    if (!form.value.username || !form.value.password) {
        alert('请输入用户名和密码！');
        return;
    }

    try {
        const res = await request.post('/api/login', form.value);
        if (res.data?.code === '2000') { // 修复：res.data 层级问题
            alert(res.data.msg);
            // 登录成功后自动请求用户列表
            getUsers();
        } else {
            alert(res.data?.msg || '登录失败');
        }
    } catch (err) {
        alert('登录请求失败：' + (err.message || '网络异常'));
        console.error('登录错误：', err);
    }
};
const getUsers = async () => {
    try {
        const res = await request.get('/api/user/all');
        if (res.data?.code === '2000') { // 修复：res.data 层级问题
            userList.value = res.data.data;
        } else {
            alert('获取用户列表失败：' + res.data?.msg || '接口异常');
        }
    } catch (err) {
        alert('获取用户列表失败：' + (err.message || '网络异常'));
        console.error('获取用户列表错误：', err);
    }
};
onMounted(async ()=>{
    try {
        // 修复：原请求无意义，可移除或补充逻辑
        await request.get('/login'); 
        // 可选：如果需要默认加载用户列表则保留，否则移除
        // getUsers();
    } catch (err) {
        console.warn('初始化请求失败：', err);
    }
})
    
</script>

<style>
* {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
}

body {
    background-color: #ffeaea;

}

.login-box {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.box {
    width: 800px;
    height: 400px;
    /* margin: auto; */
    background-color: #fcfcfc;
    display: flex;
    /* flex-direction: column; */
    justify-content: center;
    align-items: center;
    border: 2px solid rgb(255, 211, 218);
    border-radius: 15px;
    box-shadow: 0 2px 10px rgb(255, 147, 165, 0.3);
    overflow: hidden;
}

.left {
    flex: 2;
    width: 100%;
    height: 100%;
    background-color: rgb(255, 211, 218);
    background-image: url('../../public/images/pink.jpg');
    background-size: cover;
    background-position: center;
    opacity: 0.75;
    z-index: 0.9;
}

.right {
    flex: 3
}

form {
    width: 100%;
    height: 300px;
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.title {
    width: 100%;
    height: 100px;
    font-size: 24px;
    font-weight: 600;
    color: #fff;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(50deg, #facad3, #ff9db6ec)
}

input {
    padding: 10px;
    box-sizing: border-box;
    outline: none;
}

.item {
    width: 300px;
    margin: 10px;
    border-radius: 15px;
    border: 1px solid rgb(255, 211, 218);
    box-shadow: 0 4px 8px rgb(255, 147, 165, 0.05);
}

.item::placeholder {
    color: pink;
}

.item:focus-visible {
    border-color: #ff8fab;
    box-shadow: 0 0 8px rgba(255, 143, 171, 0.2);
}

.btn {
    /* background-color: pink; */
    background: linear-gradient(to right, #ffdee4, #ff9db6ec);

    color: #fcfcfc;
}

.btn:hover {
    background-color: rgb(255, 168, 183);
}
</style>
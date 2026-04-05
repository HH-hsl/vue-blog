<template>
    <header class="layout-header">
        <div class="logo">MyBlog</div>

        <div class="search-box">
            <input type="text" placeholder="搜索文章..." class="search-input" />
            <button class="search-btn">搜索</button>
            <!-- <button>AI搜索</button> -->
        </div>
        <div class="user-section">
            <template v-if="isLoggedIn">
                <img :src="user.avatar" alt="用户头像" class="avatar" />
                <button @click="logout" class="logout-btn">退出登录</button>
            </template>
            <template v-else>
                <router-link to="/login" class="login-btn">登录</router-link>
            </template>
        </div>
    </header>
</template>

<script setup>
import { ref } from 'vue'

const isLoggedIn = ref(true)
// 模拟用户信息
const user = ref({
    avatar: '/src/assets/images/pic1.jpg',
})

function logout() {
    isLoggedIn.value = false
    // 这里可以添加实际的登出逻辑
}
</script>

<style scoped lang="scss">
.layout-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 60px;
    padding: 0 36px;
    background: #fff;
    border-bottom: 1px solid #eee;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.search-box {
    width: 30%;
    height: 35px;
    border: 1px solid rgb(250, 201, 210);
    box-shadow: 0 2px 4px rgba(250, 201, 210, 0.2);
    border-radius: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .search-input {
        flex: 5;
        padding-left: 12px;
        border: none;
        outline: none;
        background: transparent;
    }

    .search-btn {
        height: 100%;
        flex: 1;
        padding: 0 16px;
        border: none;
        background: rgb(255, 151, 168);
        color: #fff;
        border-radius: 0 15px 15px 0;
        cursor: pointer;

        &:hover {
            background: rgb(254, 200, 209);
        }
    }

    @media (max-width: 768px) {
        width: 100%;
        padding: 10px;
    }
}

.login-box {
    display: flex;
    align-items: center;
    gap: 16px;

    .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        object-fit: cover;
    }
    .login-btn {
        color: #333;
        text-decoration: none;
        font-size: 16px;
    }
}

.logo {
    font-size: 22px;
    font-weight: bold;
    color: #333;
}

.nav {
    display: flex;
    gap: 24px;

    .nav-item {
        color: #333;
        text-decoration: none;
        font-size: 16px;
    }

    .nav-item.router-link-exact-active {
        color: rgb(255, 151, 168);
    }
}

.user-section {
    display: flex;
    align-items: center;
    gap: 16px;
}

.avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
}

.login-btn,
.logout-btn {
    background: none;
    border: none;
    color: rgb(255, 151, 168);
    cursor: pointer;
    font-size: 16px;
    padding: 0;
}
</style>
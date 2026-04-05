<template>
    <div class="home">
        <layout-header />
        <!-- <h1>欢迎来到个人博客系统</h1> -->
        <layout-top v-if="isShowTop"/>
        <el-container class="container height-100 top-20">
            <layout-aside v-if="!isShowTop"/>
            <layout-main />
        </el-container>
        
        
    </div>
</template>

<script setup>
import { ref ,onMounted, onUnmounted } from 'vue';
import LayoutAside from './components/LayoutAside.vue';
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutTop from './components/LayoutTop.vue';
import LayoutMain from './components/LayoutMain.vue';

const isShowTop =ref(false);
// 监听视窗大小变化的处理函数
const handleResize = () => {
    // 获取当前视窗宽度
    const windowWidth = window.innerWidth;
    // 判断宽度并更新响应式变量
    isShowTop.value = windowWidth < 1220;
};

// 组件挂载时：初始化判断 + 绑定resize事件
onMounted(() => {
    // 初始加载时执行一次，确定初始显示状态
    handleResize();
    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
});

// 组件卸载时：移除resize事件监听（防止内存泄漏）
onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
});
</script>

<style scoped lang="scss">
.home {
    text-align: center;
   
    .height-100{
        min-height: 100vh;
    }

    .top-20{
        top: 20px;
    }
}
</style>
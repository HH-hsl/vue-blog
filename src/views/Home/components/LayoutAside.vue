<template>
    <aside class="layout-aside">
        <nav class="category-nav" >
            <ul>
                <li v-for="item in categories" :key="item" 
                :class="{ active: item === activeCategory.value }" 
                @click="selectCategory(item)"
                class="nav-item">
                   <span class="nav-item-text">{{ item }}</span> 
                </li>
            </ul>
        </nav>

    </aside>
</template>

<script setup>
import { ref } from 'vue'

const categories = ['关注', '综合', '前端', '后端', 'Android', 'iOS', '人工智能', '开发工具', '代码人生', '排行榜', '社区']
const activeCategory = ref('关注')

const emit = defineEmits(['category-change'])

function selectCategory(category) {
    activeCategory.value = category
    // 可以在这里通过事件通知父组件切换分类
    emit('category-change', category)
}
</script>

<style scoped lang="scss">
.layout-aside {
    // width: 200px;
    height: 100vh;
    box-sizing: border-box;
    margin-right: 20px;

    .category-nav {
        min-width: 180px;
        height: 515px;
        // margin-top: 20px;
        background: rgba(250, 201, 210, 0.2);
        border-radius: 10px;
        overflow-y: auto; 
        overflow-x: hidden;
        padding: 8px;
        box-sizing: border-box;

        // 滚动条样式
        &::-webkit-scrollbar {
            width: 5px;
        }
        &::-webkit-scrollbar-thumb {
            background-color: rgba(212, 212, 212, 0.5);
            border-radius: 3px;
        }
        &::-webkit-scrollbar-track {
            background: transparent;
        }
        // 响应式设计
        ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        .nav-item {
            width: 100%;
            box-sizing: border-box;
            border-radius: 4px;
            font-size: 18px;
            padding: 10px 17px;
            cursor: pointer;
            transition: background 0.2s;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;

            .nav-item-text{
                vertical-align: middle;
                color: #5c5050;
            }

            &.active,
            &:hover {
                background: rgb(250, 201, 210);
                font-weight: bold;
            }
        }
    }

}
</style>
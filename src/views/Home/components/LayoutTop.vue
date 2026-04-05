<template>
    <header class="layout-top">
        <!-- 横向菜单栏 -->
        <nav class="nav-list " >
            <ul>
                <li v-for="item in categories" :key="item"
                    :class="{ active: item === activeCategory.value }"
                    @click="selectCategory(item)"
                    class="nav-item">
                    <span class="nav-item-text">{{ item }}</span>
                </li>
            </ul>
        </nav>
    
    </header>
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
.layout-top{
    width: 100%;
    margin: 0 auto;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .nav-list {
       height: 44px;
        display: flex;
        align-items: center;
        line-height: 1;
        background: rgba(250, 201, 210, 0.2);
        border-radius: 5px;
        overflow: hidden;
        padding: 0 8px;
        // max-width: 960px;
        
        ul {
            display: flex;
            flex-direction: row;
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .nav-item {
           height: 100%;
            padding: 0 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 15px;
            cursor: pointer;
            transition: all 0.2s;

            .nav-item-text {
                color: #5c5050;
            }

            &.active,
            &:hover {
                // background: rgb(250, 201, 210);
                font-weight: bold;
                .nav-item-text {
                    color: rgb(255, 151, 168);
                }
                
            }
        }
    }
}
</style>
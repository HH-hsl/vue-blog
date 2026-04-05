<template>
    <div class="detail">
        <h1>{{ article.title }}</h1>
        <div class="meta">
            <span>作者：{{ article.author }}</span>
            <span>发布时间：{{ article.createdAt }}</span>
        </div>
        <div class="content" v-html="article.content"></div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const article = ref({
    title: '',
    author: '',
    createdAt: '',
    content: ''
});

const fetchArticle = () => {
    // 假设通过路由参数 id 获取文章详情
    const id = route.params.id
    // 这里用模拟数据，实际开发中应调用接口
    // 示例：this.$http.get(`/api/articles/${id}`).then(res => { ... })
    article.value = {
        title: '示例文章标题',
        author: '张三',
        createdAt: '2024-06-01',
        content: '<p>这是文章内容，支持 <strong>HTML</strong> 渲染。</p>'
    }
};

onMounted(() => {
    fetchArticle();
});
</script>

<style scoped>
.detail {
    max-width: 800px;
    margin: 40px auto;
    padding: 24px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.detail .meta {
    color: #888;
    font-size: 14px;
    margin-bottom: 16px;
}
.detail .meta span + span {
    margin-left: 16px;
}
.detail .content {
    line-height: 1.8;
    font-size: 16px;
}
</style>
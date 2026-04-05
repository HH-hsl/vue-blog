<template>
    <div class="layout-main">
        <div class="container main-content">
            <!-- 左侧 -->
            <main class=" main-left">
                <!-- 导航区域 -->
                <div class="nav-section">
                    <ul class="nav-tabs">
                        <li class="tab active"><span>推荐</span></li>
                        <li class="tab">最新</li>
                    </ul>
                    <div class="search-section">
                        <el-select v-model="selectedTag" placeholder="Select" style="width: 120px;">
                            <el-option v-for="item in tags" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                    </div>
                </div>
                <!-- 文章列表区域 -->
                <div class="article-list">
                    <!-- 情况1：无图片（你第一张图） -->
                    <div class="article-item no-image">
                        <div class="article-item-left">
                            <div class="article-item-title">文章标题</div>
                            <div class="article-item-desc">文章描述</div>
                            <div class="article-item-info">
                                <span>作者YYY</span> |
                                <span>2025-01-01</span>
                                <span>阅读 100+</span>
                                <span>点赞 45</span>
                            </div>
                        </div>
                    </div>

                    <!-- 情况2：有图片（你第二张图） -->
                    <div class="article-item has-image">
                        <div class="article-item-left">
                            <div class="article-item-title ">文章标题，大热标题xxxx框架报雷啦</div>
                            <div class="article-item-desc ellipsis">试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试
                            </div>
                            <div class="article-item-info">
                                <span>作者XXX</span> |
                                <span>2025-01-01</span>
                                <span>阅读 100+</span>
                                <span>点赞 45</span>
                            </div>
                        </div>
                        <div class="article-item-right">
                            <img src="https://picsum.photos/120/80" alt="封面图" />
                        </div>
                    </div>
                </div>
            </main>
            <!-- 右侧 -->
            <aside class=" main-right">
                <!-- 模块1：用户 -->
                <div class="right-section">
                    <div class="first-line">
                        <div class="index-text">
                            <span class="title">下午好！</span>
                            <div class="second-line">新的一天记录每一天</div>
                        </div>
                        <button class="btn signin-btn">去签到</button>

                    </div>
                </div>
                <!-- 模块2：热门文章 -->
                <div class="right-section">
                    <Hot-List-Item />
                </div>

                <!-- 模块3：广告位 -->
                <div class="right-section ad-box">
                    <img src="https://picsum.photos/300/160" alt="广告位" class="ad-img">
                    <!-- <div class="ad-text">广告位</div> -->
                </div>
            </aside>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'



const selectedTag = ref('all')
const tags = ref([
    { value: 'all', label: '全部' },
    { value: 'vue', label: 'Vue' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'css', label: 'CSS' }
])
// 右侧热门文章静态数据
const hotArticles = ref([
    { title: 'Vue3 + Pinia 从入门到精通' },
    { title: '前端性能优化实战指南' },
    { title: 'ElementPlus 主题定制教程' },
    { title: 'CSS 实用技巧汇总' },
    { title: 'JavaScript 进阶必学知识点' }
])
</script>

<style scoped lang="scss">
.layout-main {
    width: 100%;

    .main-content {
        display: flex;
        gap: 20px;

        .main-left {
            display: flex;
            flex-direction: column;
            flex: 1;
            border-radius: 5px;
            overflow: hidden;

            // top
            .nav-section {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px;
                background-color: #fff;
                border-bottom: 1px solid #eee;

                // 推荐-文章
                .nav-tabs {
                    display: flex;
                    gap: 10px;
                    line-height: 1;

                    .tab {
                        padding: 6px 16px;
                        border: none;
                        background: none;
                        cursor: pointer;
                        border-radius: 4px;
                        transition: all 0.3s ease;
                        font-weight: 500;
                        font-size: 16px;
                        position: relative;

                        &:hover {
                            color: pink;
                        }

                        &.active {
                            color: pink;

                            &::before {
                                display: block;
                                content: "";
                                position: absolute;
                                bottom: -8px;
                                left: 50%;
                                transform: translateX(-50%);
                                width: 22%;
                                height: 1px;
                                background-color: pink;
                                border-style: solid;
                                border-radius: 2px
                            }
                        }
                    }
                }

                // 下拉选择部分
                .search-section {
                    display: flex;
                    align-items: center;
                    gap: 10px;

                }

            }

            // buttom
            .article-list {
                display: flex;
                flex-direction: column;


                .article-item {
                    display: flex;
                    background-color: #fff;
                    border-bottom: 1px solid #eee;
                    background: #fff;
                    padding: 12px 20px;
                    transition: all 0.2s ease;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 14px;
                    text-align: left !important;

                    &:hover {
                        background-color: rgb(255, 242, 244);
                        box-shadow: 0 2px 10px rgba(255, 192, 203, 0.1);
                    }

                    /* 无图模式 */
                    .article-item.no-image {
                        .article-item-left {
                            max-width: 100%;
                        }
                    }

                    /* 有图模式 */
                    .article-item.has-image {
                        .article-item-left {
                            flex: 1;
                            max-width: calc(100% - 120px);
                        }

                        .article-item-right {
                            flex-shrink: 0;
                            width: 120px;
                            height: 80px;
                            border-radius: 8px;
                            overflow: hidden;

                            img {
                                width: 100%;
                                height: 100%;

                                object-fit: cover;
                            }
                        }
                    }

                    /* 标题 */
                    .article-item-title {
                        font-size: 16px;
                        font-weight: 600;
                        color: #333;
                        margin-bottom: 6px;

                    }

                    /* 描述 */
                    .article-item-desc {
                        font-size: 14px;
                        color: #999;
                        line-height: 1.5;
                        margin-bottom: 10px;
                        width: 100%;

                    }

                    /* 信息栏 */
                    .article-item-info {
                        font-size: 12px;
                        color: #999;
                        display: flex;
                        gap: 8px;
                    }
                }
            }
        }

        .main-right {
            width: 250px;
            display: flex;
            flex-direction: column;
            gap: 16px;

            .right-section {
                background: #fff;
                border-radius: 8px;
                // padding: 16px;
                border: 1px solid #f5ecef;

                /* 信息 */
                .first-line{
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    justify-content: space-between;
                    padding: 20px;

                   
                    .index-text{
                        display: flex;
                        flex-direction: column;
                        .title{
                            color: black;
                            font-size: 16px;
                            font-weight: 600;
                            line-height: 24px;
                            text-align: left;
                        }
                        .second-line{
                            color: #999;
                            font-size: 12px;
                            font-weight: 400;
                            line-height: 24px;
                            margin-top: 2px;
                        }
                    }
                    .btn{
                        border-radius: 4px;
                        height: 36px;
                        width: 74px;
                        box-sizing: border-box;
                        display: flex;
                        flex-direction: row;
                        align-items: center;
                        justify-content: center;
                        border: 1px solid rgba(252, 156, 156, 0.3);
                        background-color: rgba(252, 156, 156, .05);
                        color: rgb(255, 157, 173);
                    }
                }
                /* 右侧标题 */
                .right-title {
                    font-size: 16px;
                    font-weight: 600;
                    color: #333;
                    margin-bottom: 12px;
                    padding-bottom: 8px;
                    border-bottom: 2px solid pink;
                    position: relative;
                }
                // 热榜
                 .hot-article-list {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    .hot-article {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        cursor: pointer;
                        font-size: 14px;
                    }
                    .hot-article .num {
                        display: inline-block;
                        width: 20px;
                        height: 20px;
                        background-color: pink;
                        color: #fff;
                        text-align: center;
                        line-height: 20px;
                        border-radius: 4px;
                        font-size: 12px;
                    }
                    .hot-article .title {
                        flex: 1;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    .hot-article:hover .title {
                        color: pink;
                    }
                }
                
            }
           
            /* 广告位 */
            .ad-box {
                padding: 0;
                overflow: hidden;
                .ad-img {
                    width: 100%;
                    height: 160px;
                    object-fit: cover;
                }
                .ad-text {
                    text-align: center;
                    padding: 8px 0;
                    font-size: 13px;
                    color: #999;
                    background: #fff;
                }
            }
          
        }
    }
}




:deep(.el-select__wrapper.is-focused) {
    box-shadow: 0 0 0 1px pink;
}

:deep(.el-select-dropdown__item.is-selected) {
    color: pink !important;
}
</style>

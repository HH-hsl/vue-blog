<template>
<div class="hot-list-item">
    <!-- 标题 -->
    <div class="hot-list-header">
        <div class="hot-list-title">
            <span class="hot-icon">O</span>
            <span class="title-text">热门文章</span>
        </div>
        <div class="item-header-button">
            <span class="hot-icon">O</span>
            <span class="text">换一换</span>
        </div>
    </div>

    <!-- 分割线 -->
    <div class="divider">
        <div class="content"></div>
    </div>

    <!-- 内容 -->
    <ul class="hot-item-body">
        <!-- 根据主题不同显示不同的内容，使用插槽 -->
        <div class="content-item">
            <li class="hot-item hot-item-article" v-for="(item,index) in 5">
                <div class="body-index first-idex">{{index+1}}</div>
                <div class="hot-item-text  hot-item-text-article">
                    <a href="#" class="title-articles">文章标题需要很长的内容才可以做占位</a>
                </div>
            </li>
        </div>
    </ul>

    <!-- 分割线 -->
    <div class="divider">
        <div class="content"></div>
    </div>

    <!-- 更多 -->
    <div class="hot-item-footer">
        <a href="#" class="item-footer-button">
            <span class="text">查看更多</span>
            <span class="hot-icon">></span>
        </a>
    </div>
</div>
</template>

<script setup >
    
</script>

<style scoped lang="scss">

.hot-list-item{
    border-radius: 4px;
    background-color: var(--juejin-layer-1);
    // margin-bottom: 1.66rem;
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 12px 8px;
    overflow: hidden;

    .hot-list-header{
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
        padding: 0 8px;
        .hot-list-title{
            display: flex;
            flex-direction: row;
            font-weight: 500;
            font-size: 16px;
            line-height: 24px;
            color: black;
            align-items: center;
            .hot-icon{
                width: 1.66rem;
                height: 1.66rem;
                // line-height: 0;
                margin-right: .66rem;
            }
        }
        .item-header-button{
            display: flex;
            flex-direction: row;
            align-items: center;
            user-select: none;
            cursor: pointer;
            .text{
                margin-left:4px ;
                color: #999;
            }
        }

    }

    .divider{
        width: 100%;
        height: 1px;
        box-sizing: border-box;
        .content{
           margin: 0 8px;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.05);
        }
    }

    .hot-item-body{
        .hot-item{
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 8px;
            border-radius: 4px;
            font-size: 14px;
            line-height: 24px;
            .body-index{
                font-weight: 800;
                min-width: 18px;
                line-height: 22px;
                margin: 0 8px 0 0;
                color: #999;
                font-family: Archivo;
                text-align: left;

            }
            .first-idex{
                background: linear-gradient(180deg, #f64242 20%, rgba(246, 66, 66, .4) 80%);
                background-clip: text;
                color: transparent;
            }

            .hot-item-text{
                color: #313131;
                text-overflow: ellipsis;
                white-space: nowrap;
                overflow: hidden;
                flex: 1;
                .title-articles{
                    color: var(--juejin-font-1);
                    display: inline-block;
                    width: 100%;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    overflow: hidden;
                }
            }
            .hot-item-text-article{
                display: flex;
                align-items: center;
            }
        }

    }

    .hot-item-footer{
        height: 32px;
        display: flex;
        justify-content: center;
        align-items: flex-end;
        .item-footer-button{
            font-size: 14px;
            color: #999;
            line-height: 24px;
            display: flex;
            flex-direction: row;
            align-items: center;
        }
    }
}

</style>
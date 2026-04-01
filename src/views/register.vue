<template>
    <div class="register-box">
        <div class="box">
            <!-- 左边 -->
            <div class="left">
                <div class="title">
                    <h2>注册</h2>
                </div>
                <form method="post" action="/register">
                    <input class="item" type="text" name="username" placeholder="用户名">
                    <input class="item" type="password" name="password" placeholder="密码">
                    <input class="item" type="password" name="repassword" placeholder="确认密码">
                    <input class="item btn" type="submit" value="注册">
                </form>
            </div>
            <!-- 右边 -->

            <div class="right">

            </div>
        </div>
    </div>
</template>

<script setup >
    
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

.register-box {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.box {
    width: 800px;
    height: 400px;
    /* 轻微调高适配多一个输入框 */
    background-color: #fcfcfc;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 2px solid rgb(255, 211, 218);
    border-radius: 15px;
    box-shadow: 0 2px 10px rgb(255, 147, 165, 0.3);
    overflow: hidden;
}

.right {
    flex: 2;
    width: 100%;
    height: 100%;
    background-color: rgb(255, 211, 218);
    background-image: url('../../public/images/pink.jpg');
    /* 复用登录页的背景图 */
    background-size: cover;
    background-position: center;
    opacity: 0.75;
    z-index: 0.9;
}

.left {
    flex: 3
}

form {
    width: 100%;
    height: 300px;
    /* 适配多一个输入框的高度 */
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
    background: linear-gradient(to right, #ffdee4, #ff9db6ec);
    color: #fcfcfc;
}

.btn:hover {
    background-color: rgb(255, 168, 183);
}
</style>
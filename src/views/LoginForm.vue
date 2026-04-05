<!-- LoginForm.vue -->
<template>
  <div class="login-container">
    <el-card class="login-card" shadow="always">
      <h2 class="title">用户登录</h2>
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        status-icon
        label-width="auto"
        size="large"
        @submit.prevent="handleLogin"
      >
        <!-- 账号输入 -->
        <el-form-item prop="username" label="账号">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名或手机号"
            clearable
            :prefix-icon="User"
          />
        </el-form-item>

        <!-- 密码输入 -->
        <el-form-item prop="password" label="密码">
          <el-input
            v-model="loginForm.password"
            type="password"
            show-password
            placeholder="请输入密码"
            :prefix-icon="Lock"
          />
        </el-form-item>

        <!-- 记住密码 & 忘记密码行 -->
        <el-row justify="space-between" class="options-row">
          <el-col :span="12">
            <el-checkbox v-model="loginForm.rememberMe" label="记住密码" />
          </el-col>
          <el-col :span="12" style="text-align: right;">
            <el-link type="primary" :underline="false" @click="handleForgotPassword">
              忘记密码？
            </el-link>
          </el-col>
        </el-row>

        <!-- 提交按钮 -->
        <el-form-item>
          <el-button
            type="primary"
            native-type="submit"
            :loading="isLoading"
            :disabled="isLoading"
            size="large"
            class="submit-btn"
          >
            {{ submitButtonText }}
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useAttrs } from 'vue'

// 支持自定义提交按钮文本
const attrs = useAttrs()
const submitText = attrs.submitText || '登录'
// 登录提交事件，由父组件传入具体的登录逻辑
const onSubmit = attrs.onSubmit

// 响应式数据
const loginFormRef = ref(null) // 表单引用，用于校验
const isLoading = ref(false) // 提交按钮加载状态

// 表单数据
const loginForm = reactive({
    username: '',
    password: '',
    rememberMe: false // 记住密码
})

// 表单校验规则
const loginRules = {
    username: [
        { required: true, message: '请输入账号', trigger: 'blur' },
        { min: 3, max: 20, message: '账号长度在 3 到 20 个字符', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
    ]
}

// 计算属性：提交按钮文本
const submitButtonText = computed(() => submitText)

// 处理登录提交
const handleLogin = async () => {
    if (!loginFormRef.value) return

    try {
        // 触发表单校验
        await loginFormRef.value.validate()
        isLoading.value = true
        // 调用父组件传入的登录方法
        await onSubmit(loginForm)
        // 登录成功后的处理（可选）
        // ElMessage.success('登录成功!')
    } catch (error) {
        console.error('登录失败:', error)
        // 校验失败或其他错误的处理已在 Element UI 中自动处理
    } finally {
        isLoading.value = false
    }
}

// 处理忘记密码
const handleForgotPassword = () => {
    ElMessage.info('请前往密码找回页面')
    // 这里可以跳转到密码找回路由
    // router.push('/forgot-password')
}

// 组件挂载时，尝试加载“记住密码”的数据
onMounted(() => {
    if (typeof window !== 'undefined') {
        const savedUsername = localStorage.getItem('rememberedUsername')
        const shouldRemember = localStorage.getItem('shouldRemember') === 'true'
        if (savedUsername && shouldRemember) {
            loginForm.username = savedUsername
            loginForm.rememberMe = true
        }
    }
})
</script>

<style scoped>
/* 样式部分 */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px; /* 为移动端添加内边距 */
  box-sizing: border-box;
}

.login-card {
  width: 100%;
  max-width: 400px; /* 限制卡片最大宽度 */
  padding: 30px 20px; /* 上下内边距更大，左右适中 */
  box-sizing: border-box;
}

.title {
  text-align: center;
  margin-bottom: 30px;
  font-size: 24px;
  font-weight: 500;
  color: #303133;
}

.options-row {
  margin-bottom: 20px;
}

.submit-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-container {
    padding: 10px;
  }

  .login-card {
    max-width: 100%; /* 移动端卡片占满容器 */
    padding: 20px 15px;
  }

  .title {
    font-size: 20px;
    margin-bottom: 25px;
  }

  .submit-btn {
    height: 44px;
  }
}
</style>
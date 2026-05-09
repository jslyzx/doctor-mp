<script setup lang="ts">
import { useUserStore } from '@/store/userStore'

definePage({
  name: 'login',
  type: 'home',
  style: { navigationBarTitleText: '君实生物临床端' },
})

const router = useRouter()
const userStore = useUserStore()

const handleLogin = (role: 'doctor' | 'helper') => {
  userStore.login(role)
  if (role === 'doctor') {
    router.replaceAll('/pages/doctor/home/index')
  }
  else {
    router.replaceAll('/pages/helper/home/index')
  }
}
</script>

<template>
  <view class="login-bg" />

  <view class="h-100vh flex flex-col">
    <view class="flex flex-col items-center flex-shrink-0" style="padding: 60px 0 30px;">
      <view class="text-48px">🏥</view>
      <view class="text-white mt-15px text-20px font-300 tracking-2px">君实生物 | 临床端</view>
    </view>

    <view class="flex-1 bg-white rounded-t-32px p-40px 30px flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.1)] relative">
      <view class="mb-32px text-center">
        <view class="text-24px font-700 text-[#1D2129]">欢迎回来</view>
        <view class="text-[#86909C] text-14px mt-4px">请选择您的身份进入管理后台</view>
      </view>

      <view class="flex flex-col gap-16px mt-20px">
        <wd-button size="large" custom-class="!bg-[#0052D9] !border-none !rounded-16px !h-56px !text-16px !font-600 shadow-lg shadow-blue-500/30" @click="handleLogin('doctor')">
          <text class="mr-8px">👨‍⚕️</text> 我是医生
        </wd-button>
        <wd-button size="large" custom-class="!bg-[#2BA471] !border-none !rounded-16px !h-56px !text-16px !font-600 shadow-lg shadow-green-500/30" @click="handleLogin('helper')">
          <text class="mr-8px">🧑‍💻</text> 我是项目专员
        </wd-button>
      </view>

      <view class="text-13px text-[#86909C] mt-auto text-center pb-20px">
        <view>仅限君实生物临床项目授权人员使用</view>
        <view class="mt-4px">提供技术支持 v2.0.0</view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.login-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #0052D9 0%, #002B80 100%);
  z-index: -1;
}
</style>

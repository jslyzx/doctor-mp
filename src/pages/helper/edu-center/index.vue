<script setup lang="ts">
definePage({
  name: 'helper-edu-center',
  style: { navigationBarTitleText: '培训中心' },
})

const router = useRouter()
const courses = [
  { title: '项目入组 SOP', tag: '必修', progress: 100 },
  { title: 'AE/SAE 识别与上报', tag: '必修', progress: 75 },
  { title: '患者沟通话术', tag: '选修', progress: 30 },
]
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="培训中心" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-gradient-to-br from-[#2BA471] to-[#0052D9] rounded-20px p-20px text-white mb-16px">
        <view class="text-22px font-700">专员培训</view>
        <view class="text-13px opacity-85 mt-6px">覆盖项目文件、患者教育与异常处理流程</view>
      </view>
      <view class="flex flex-col gap-12px">
        <view v-for="course in courses" :key="course.title" class="bg-white rounded-16px p-18px border border-solid border-[#F0F2F5]">
          <view class="flex justify-between items-center mb-12px">
            <view class="text-16px font-700 text-[#1D2129]">{{ course.title }}</view>
            <view class="text-12px text-[#0052D9]">{{ course.tag }}</view>
          </view>
          <wd-progress :percentage="course.progress" />
        </view>
      </view>
    </view>
  </view>
</template>

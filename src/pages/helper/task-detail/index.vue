<script setup lang="ts">
import { helperApi } from '@/api/helper'

definePage({
  name: 'helper-task-detail',
  style: { navigationBarTitleText: '任务处理' },
})

const router = useRouter()
const route = useRoute()
const taskId = Number(route.query.id || 0)
const { data: todosResponse } = useRequest(helperApi.getTodos)
const task = computed(() => todosResponse.value?.data?.find((item: any) => item.id === taskId) || todosResponse.value?.data?.[0])

const isHighPriority = computed(() => task.value?.priority === 'high')
const priorityText = computed(() => {
  if (!task.value) return '--'
  if (task.value.priority === 'high') return '紧急任务'
  if (task.value.priority === 'med') return '常规任务'
  return '低优任务'
})

function completeTask() {
  const type = task.value?.type || ''
  if (type.includes('入组')) router.push('/pages/helper/enroll-form/index')
  else if (type.includes('召回')) router.push('/pages/helper/recall-form/index')
  else if (type.includes('异常')) router.push('/pages/helper/abnormal-form/index')
  else if (type.includes('教育')) router.push('/pages/helper/edu-form/index')
  else if (type.includes('材料')) router.push('/pages/helper/upload-docs/index')
  else {
    uni.showToast({ title: '任务已完成', icon: 'success' })
    setTimeout(() => router.back(), 500)
  }
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-120px">
    <wd-navbar title="任务处理" fixed placeholder left-arrow custom-style="background: transparent !important;" title-class="!text-white" left-arrow-class="!text-white" @click-left="router.back()" />

    <view
      class="mt-[-44px] pt-88px pb-70px px-20px text-white rounded-b-24px shadow-lg"
      :class="isHighPriority ? 'bg-gradient-to-br from-[#D54941] to-[#B22222]' : 'bg-gradient-to-br from-[#2BA471] to-[#17A05D]'"
    >
      <view class="text-center">
        <view class="inline-block bg-white/15 border border-solid border-white/30 rounded-20px px-12px py-4px text-11px mb-12px">{{ priorityText }}</view>
        <view class="text-28px font-800 mb-8px">{{ task?.type || '加载中' }}</view>
        <view class="text-13px opacity-85">更新时间：{{ task?.time || '--' }}</view>
      </view>
    </view>

    <view class="p-16px mt-[-34px] relative z-10">
      <view v-if="task" class="bg-white rounded-18px p-20px border border-solid border-[#F0F2F5] shadow-sm mb-16px">
        <view class="flex justify-between py-14px border-b border-solid border-[#F0F2F5]">
          <view class="text-14px text-[#86909C]">关联患者</view>
          <view class="text-15px font-700 text-[#1D2129]">{{ task.patient }}</view>
        </view>
        <view class="flex justify-between py-14px border-b border-solid border-[#F0F2F5]">
          <view class="text-14px text-[#86909C]">任务编号</view>
          <view class="text-15px font-700 text-[#1D2129]">JS-T{{ task.id }}</view>
        </view>
        <view class="flex justify-between py-14px border-b border-solid border-[#F0F2F5]">
          <view class="text-14px text-[#86909C]">计划时间</view>
          <view class="text-15px font-700 text-[#1D2129]">今日 {{ task.time }}</view>
        </view>
        <view class="py-14px">
          <view class="text-14px text-[#86909C] mb-8px">任务描述</view>
          <view class="bg-[#F7F8FA] rounded-10px p-12px text-13px text-[#4E5969] leading-relaxed">{{ task.desc }}</view>
        </view>
      </view>

      <view class="text-16px font-700 text-[#1D2129] mb-12px px-4px">操作指南</view>
      <view class="bg-white rounded-16px p-18px border border-solid border-[#F0F2F5] shadow-sm mb-16px text-13px text-[#4E5969] leading-7">
        <view>1. 请先核实关联患者的基本身份信息。</view>
        <view>2. 按 SOP 要求在指定时间内完成数据采集、沟通或材料核对。</view>
        <view>3. 处理完成后提交结果，系统将同步至项目流转记录。</view>
      </view>

      <view class="bg-white rounded-16px p-18px border border-solid border-[#F0F2F5] shadow-sm">
        <view class="text-16px font-700 text-[#1D2129] mb-14px">处理记录</view>
        <wd-textarea placeholder="请输入本次处理说明、患者反馈或补访结果" :maxlength="300" clearable />
      </view>
    </view>

    <view class="fixed bottom-0 left-0 right-0 bg-white px-16px pt-14px pb-safe shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex gap-12px">
      <wd-button plain block @click="uni.makePhoneCall({ phoneNumber: '13800138000' })">联系患者</wd-button>
      <wd-button type="success" block @click="completeTask">前往处理及填报</wd-button>
    </view>
  </view>
</template>

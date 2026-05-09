<script setup lang="ts">
import { helperApi } from '@/api/helper'
import { clinicalApi } from '@/api/clinical'
import { useUserStore } from '@/store/userStore'

definePage({
  name: 'helper-home',
  layout: 'tabbar',
  style: { navigationBarTitleText: '专员工作台' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('helper-home')
})

const router = useRouter()
const userStore = useUserStore()

const { data: todosResponse } = useRequest(helperApi.getTodos)
const { data: messagesResponse } = useRequest(clinicalApi.getMessages)
const { data: statsResponse } = useRequest(helperApi.getStats)

const unreadCount = computed(() => messagesResponse.value?.data?.filter((m: any) => m.unread).length || 0)

const showQrModal = ref(false)
const showNoticeModal = ref(false)

const handleTodoClick = (todo: any) => {
  if (todo.type === '材料待上传') {
    router.push(`/pages/helper/upload-docs/index?id=${todo.id}`)
  } else {
    router.push(`/pages/helper/task-detail/index?id=${todo.id}`)
  }
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px relative">
    <view class="absolute top-0 left-0 w-full h-240px bg-gradient-to-b from-[#2BA471] to-transparent z-0"></view>

    <view class="relative z-1 p-16px pt-40px">
      <!-- 头部信息 -->
      <view class="flex justify-between items-center mb-24px text-white">
        <view class="flex items-center gap-16px">
          <image :src="userStore.info.avatar" class="w-60px h-60px rounded-full border-2 border-solid border-white/40 shadow-md" />
          <view>
            <view class="text-22px font-700 mb-4px">{{ userStore.info.name }}</view>
            <view class="text-13px opacity-85">{{ userStore.info.title }}</view>
          </view>
        </view>
        <view class="flex gap-12px">
          <view class="w-44px h-44px bg-white/20 rounded-full flex items-center justify-center text-20px relative active:scale-90 transition-transform" @click="showNoticeModal = true">
            <text>📢</text>
            <view class="absolute top-0 right-0 bg-[#E37318] text-white text-10px min-w-18px h-18px rounded-full flex items-center justify-center border-2 border-solid border-[#2BA471]">
              !
            </view>
          </view>
          <view class="w-44px h-44px bg-white/20 rounded-full flex items-center justify-center text-20px relative active:scale-90 transition-transform" @click="router.push('/pages/messages/index')">
            <text>🔔</text>
            <view v-if="unreadCount > 0" class="absolute top-0 right-0 bg-[#D54941] text-white text-10px min-w-18px h-18px rounded-full flex items-center justify-center border-2 border-solid border-[#2BA471]">
              {{ unreadCount > 99 ? '99+' : unreadCount }}
            </view>
          </view>
        </view>
      </view>

      <view class="inline-block text-11px mb-24px bg-white/20 px-10px py-4px rounded-20px text-white backdrop-blur-sm">
        📍 {{ userStore.info.center }} - {{ userStore.info.hospital }}
      </view>

      <!-- 核心统计 -->
      <view class="flex bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5] mb-20px divide-x divide-solid divide-[#F0F2F5]" @click="router.push('/pages/helper/task-list/index')">
        <view class="flex-1 text-center">
          <view class="text-24px font-700 text-[#1D2129]">100</view>
          <view class="text-12px text-[#86909C] mt-4px">本周应入组人数</view>
        </view>
        <view class="flex-1 text-center">
          <view class="text-24px font-700 text-[#1D2129]">{{ statsResponse?.data?.totalPatients || '-' }}</view>
          <view class="text-12px text-[#86909C] mt-4px">已入组人数</view>
        </view>
        <view class="flex-1 text-center">
          <view class="text-24px font-700 text-[#E37318]">14</view>
          <view class="text-12px text-[#86909C] mt-4px">待处理任务</view>
        </view>
      </view>

      <!-- 功能矩阵 -->
      <view class="flex justify-between items-end mb-16px mt-8px">
        <view class="text-16px font-700 text-[#1D2129]">核心职能</view>
        <view class="text-12px text-[#0052D9]" @click="router.push('/pages/helper/task-list/index')">更多应用 ›</view>
      </view>
      
      <view class="grid grid-cols-4 gap-12px mb-16px">
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="showQrModal = true">
          <view class="w-48px h-48px bg-[#FFF2E6] text-[#E37318] rounded-16px flex items-center justify-center text-20px shadow-sm border border-solid border-[#E37318]/10">📷</view>
          <view class="text-12px text-[#1D2129] font-600">专属二维码</view>
        </view>
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/helper/enroll-form/index')">
          <view class="w-48px h-48px bg-[#E8F8E8] text-[#2BA471] rounded-16px flex items-center justify-center text-20px shadow-sm border border-solid border-[#2BA471]/10">✨</view>
          <view class="text-12px text-[#1D2129] font-600">现场入组</view>
        </view>
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/helper/edu-form/index')">
          <view class="w-48px h-48px bg-[#E6F0FF] text-[#0052D9] rounded-16px flex items-center justify-center text-20px shadow-sm border border-solid border-[#0052D9]/10">📚</view>
          <view class="text-12px text-[#1D2129] font-600">首周期教育</view>
        </view>
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/helper/recall-form/index')">
          <view class="w-48px h-48px bg-[#FFEBEB] text-[#D54941] rounded-16px flex items-center justify-center text-20px shadow-sm border border-solid border-[#D54941]/10">📞</view>
          <view class="text-12px text-[#1D2129] font-600">失访召回</view>
        </view>
      </view>

      <view class="grid grid-cols-4 gap-12px mb-24px">
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/patient-list/index')">
          <view class="w-48px h-48px bg-[#E6FFFB] text-[#13C2C2] rounded-16px flex items-center justify-center text-20px shadow-sm border border-solid border-[#13C2C2]/10">👥</view>
          <view class="text-12px text-[#1D2129] font-600">患者管理</view>
        </view>
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/helper/abnormal-form/index')">
          <view class="w-48px h-48px bg-[#F3E8FF] text-[#7367F0] rounded-16px flex items-center justify-center text-20px shadow-sm border border-solid border-[#7367F0]/10">⚠️</view>
          <view class="text-12px text-[#1D2129] font-600">异常回流</view>
        </view>
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/helper/work-record/index')">
          <view class="w-48px h-48px bg-gradient-to-br from-[#4481EB] to-[#04BEFE] text-white rounded-16px flex items-center justify-center text-20px shadow-sm">📎</view>
          <view class="text-12px text-[#1D2129] font-600">工作纪实</view>
        </view>
        <view class="flex flex-col items-center gap-8px active:scale-90 transition-transform" @click="router.push('/pages/helper/edu-center/index')">
          <view class="w-48px h-48px bg-gradient-to-br from-[#2BA471] to-[#34C759] text-white rounded-16px flex items-center justify-center text-20px shadow-sm">📖</view>
          <view class="text-12px text-[#1D2129] font-600">培训中心</view>
        </view>
      </view>

      <!-- 待办任务流 -->
      <view class="flex justify-between items-end mb-16px">
        <view class="text-16px font-700 text-[#1D2129]">今日待办</view>
        <view class="text-12px text-[#0052D9]" @click="router.push('/pages/helper/task-list/index')">查看全部 ›</view>
      </view>

      <view class="bg-white rounded-20px p-8px shadow-sm border border-solid border-[#F0F2F5]">
        <view v-if="!todosResponse?.data || todosResponse.data.length === 0" class="py-30px text-center text-[#86909C] text-13px">
          太棒了，今日没有待处理的事项 🎉
        </view>

        <view v-else class="flex flex-col">
          <view 
            v-for="(todo, index) in todosResponse.data.slice(0, 5)" 
            :key="todo.id"
            class="p-12px flex border-b border-solid border-[#F7F8FA] active:bg-[#F9FAFB] transition-colors"
            :class="{ 'border-b-0': index === todosResponse.data.slice(0, 5).length - 1, 'bg-[#FFEBEB]/30': todo.type === '异常回流' }"
            @click="handleTodoClick(todo)"
          >
            <view class="flex-1">
              <view class="flex items-center gap-8px mb-4px">
                <view class="px-6px py-2px rounded-4px text-10px font-600" :class="[
                  todo.priority === 'high' ? 'bg-[#FFEBEB] text-[#D54941]' : 
                  todo.priority === 'med' ? 'bg-[#FFF2E6] text-[#E37318]' : 'bg-[#E6F0FF] text-[#0052D9]'
                ]">{{ todo.priority === 'high' ? '高' : (todo.priority === 'med' ? '中' : '低') }}</view>
                <view class="text-14px font-700 text-[#1D2129]">{{ todo.type }} - {{ todo.patient }}</view>
              </view>
              <view class="text-12px text-[#4E5969] line-clamp-1">{{ todo.desc }}</view>
            </view>
            <view class="text-right flex flex-col justify-between items-end ml-12px">
              <view class="text-11px text-[#86909C]">{{ todo.time }}</view>
              <view class="text-12px font-600" :class="todo.type === '异常回流' ? 'text-[#D54941]' : 'text-[#2BA471]'">
                {{ todo.type === '异常回流' ? '上报' : (todo.type === '材料待上传' ? '上传' : '处理') }}
              </view>
            </view>
          </view>
        </view>
      </view>

    </view>
  </view>

  <!-- 二维码弹窗 -->
  <wd-popup v-model="showQrModal" custom-style="background: transparent;">
    <view class="w-320px bg-white rounded-32px p-32px 24px text-center shadow-2xl relative overflow-hidden">
      <view class="absolute top-0 left-0 w-full h-8px bg-gradient-to-r from-[#2BA471] to-[#0052D9]"></view>
      <view class="text-14px text-[#86909C] leading-relaxed mb-24px">
        【专员端】专属扫码入组工具<br>通过此码扫入的患者将自动关联至您的名下
      </view>
      <view class="bg-[#F8F9FA] rounded-20px p-24px">
        <view class="text-24px font-700 text-[#1D2129] mb-4px">{{ userStore.info.name }}</view>
        <view class="text-13px text-[#86909C]">{{ userStore.info.title }} | {{ userStore.info.center }}</view>
        
        <view class="w-160px h-160px mx-auto my-20px bg-white p-10px rounded-12px shadow-sm">
          <image src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://junshi.com/enroll" class="w-full h-full" />
        </view>
        
        <view class="text-12px text-[#4E5969] leading-relaxed">
          患者扫描此码即可开始<br>“自主入组”申请流程
        </view>
      </view>
      <view class="mt-24px text-[#86909C] text-24px" @click="showQrModal = false">✕</view>
    </view>
  </wd-popup>

  <wd-popup v-model="showNoticeModal" custom-style="background: transparent;">
    <view class="w-336px bg-white rounded-24px overflow-hidden shadow-2xl">
      <view class="bg-gradient-to-br from-[#1D2129] to-[#4E5969] p-24px text-white">
        <view class="flex justify-between items-center">
          <view class="text-18px font-700">📢 项目公告</view>
          <view class="text-12px opacity-70">2024-04-27</view>
        </view>
      </view>
      <view class="p-24px text-14px leading-7 text-[#4E5969]">
        <view class="font-700 text-[#1D2129] mb-12px">【置顶】ADC 研究项目 V2.4 补丁说明</view>
        <view>各位专员：</view>
        <view class="my-8px">请务必于本周五 18:00 前完成 D10 随访数据的质控核对。本次更新涉及 AE 事件的分级标准微调，请知悉。</view>
        <view>感谢大家的配合！</view>
      </view>
      <view class="px-24px pb-24px">
        <wd-button type="success" block @click="showNoticeModal = false">我知道了</wd-button>
      </view>
    </view>
  </wd-popup>
</template>

<script setup lang="ts">
import { doctorApi } from '@/api/doctor'
import { clinicalApi } from '@/api/clinical'
import { useUserStore } from '@/store/userStore'

definePage({
  name: 'doctor-home',
  layout: 'tabbar',
  style: { navigationBarTitleText: '医生工作台' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('doctor-home')
})

const router = useRouter()
const userStore = useUserStore()

const { data: todosResponse } = useRequest(doctorApi.getTodos)
const { data: messagesResponse } = useRequest(clinicalApi.getMessages)
const { data: statsResponse } = useRequest(doctorApi.getStats)

const unreadCount = computed(() => messagesResponse.value?.data?.filter((m: any) => m.unread).length || 0)

const showQrModal = ref(false)
const isBatchMode = ref(false)
const checkedEnrollIds = ref<number[]>([])

const enrollTodos = computed(() => todosResponse.value?.data?.filter((todo: any) => todo.type === '入组确认') || [])

const handleTodoClick = (todo: any) => {
  if (isBatchMode.value && todo.type === '入组确认') {
    toggleEnrollCheck(todo.id)
    return
  }
  if (todo.type === '入组确认') {
    router.push(`/pages/doctor/enroll-confirm/index?id=${todo.id}`)
  } else {
    router.push(`/pages/doctor/ae-handler/index?id=${todo.id}`)
  }
}

function toggleBatchMode(show: boolean) {
  isBatchMode.value = show
  if (!show) {
    checkedEnrollIds.value = []
  }
}

function toggleEnrollCheck(id: number) {
  const index = checkedEnrollIds.value.indexOf(id)
  if (index >= 0) {
    checkedEnrollIds.value.splice(index, 1)
  }
  else {
    checkedEnrollIds.value.push(id)
  }
}

function handleBatchEnroll() {
  if (checkedEnrollIds.value.length === 0) {
    uni.showToast({ title: '请选择入组患者', icon: 'none' })
    return
  }
  uni.showModal({
    title: '批量入组确认',
    content: `确定将选中的 ${checkedEnrollIds.value.length} 位患者确认入组吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '批量入组成功', icon: 'success' })
        toggleBatchMode(false)
      }
    },
  })
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px relative">
    <view class="absolute top-0 left-0 w-full h-240px bg-gradient-to-b from-[#0052D9] to-transparent z-0"></view>

    <view class="relative z-1 p-16px pt-40px">
      <!-- 头部信息 -->
      <view class="flex justify-between items-center mb-24px text-white">
        <view class="flex items-center gap-16px">
          <image :src="userStore.info.avatar" class="w-60px h-60px rounded-full border-2 border-solid border-white/40 shadow-md" />
          <view>
            <view class="text-22px font-700 mb-6px">{{ userStore.info.name }}</view>
            <view class="text-13px opacity-90 mb-8px">{{ userStore.info.title }} | {{ userStore.info.dept }}</view>
            <view class="flex gap-6px">
              <view class="px-8px py-2px bg-white/20 rounded-4px text-10px backdrop-blur-md border border-solid border-white/10">三甲医院</view>
              <view class="px-8px py-2px bg-white/20 rounded-4px text-10px backdrop-blur-md border border-solid border-white/10">{{ userStore.info.hospital }}</view>
            </view>
          </view>
        </view>
        <view class="w-44px h-44px bg-white/20 rounded-full flex items-center justify-center text-20px relative active:scale-90 transition-transform" @click="router.push('/pages/messages/index')">
          <wd-icon name="notification" size="24px" color="#fff" />
          <view v-if="unreadCount > 0" class="absolute top-0 right-0 bg-[#D54941] text-white text-10px min-w-18px h-18px rounded-full flex items-center justify-center border-2 border-solid border-[#0052D9]">
            {{ unreadCount > 99 ? '99+' : unreadCount }}
          </view>
        </view>
      </view>



      <!-- 核心统计 -->
      <view class="flex bg-white/90 backdrop-blur-md rounded-24px p-20px shadow-sm border border-solid border-white mb-20px gap-12px">
        <view class="flex-1 text-center py-4px" @click="router.push('/pages/patient-list/index?filter=warning')">
          <view class="text-26px font-700 text-[#0052D9] mb-4px">{{ statsResponse?.data?.warningCount || 0 }}</view>
          <view class="text-12px text-[#86909C]">预警信息</view>
        </view>
        <view class="w-1px h-40px bg-[#F0F2F5] self-center"></view>
        <view class="flex-1 text-center py-4px" @click="router.push('/pages/patient-list/index?filter=enrolled')">
          <view class="text-26px font-700 text-[#0052D9] mb-4px">{{ statsResponse?.data?.totalEnrolled || 0 }}</view>
          <view class="text-12px text-[#86909C]">管理患者</view>
        </view>
        <view class="w-1px h-40px bg-[#F0F2F5] self-center"></view>
        <view class="flex-1 text-center py-4px" @click="router.push('/pages/doctor/ae-list/index')">
          <view class="text-26px font-700 text-[#0052D9] mb-4px">{{ statsResponse?.data?.aeCount || 0 }}</view>
          <view class="text-12px text-[#86909C]">异常事件</view>
        </view>
      </view>

      <!-- 快捷入口 -->
      <view class="flex gap-12px mb-20px">
        <view class="flex-1 flex items-center gap-16px p-16px rounded-24px bg-[#FFF2E6] border border-solid border-white shadow-sm active:scale-98 transition-transform relative" @click="showQrModal = true">
          <view class="w-48px h-48px rounded-16px bg-gradient-to-br from-[#FF9F43] to-[#FF6B6B] text-white flex items-center justify-center shadow-md">
            <wd-icon name="qrcode" size="24px" />
          </view>
          <view class="text-16px font-700 text-[#1D2129]">专属二维码</view>
          <view class="absolute top-12px right-12px w-8px h-8px bg-[#FF6B6B] rounded-full border-2 border-solid border-white"></view>
        </view>
        <view class="flex-1 flex items-center gap-16px p-16px rounded-24px bg-[#E8F8F0] border border-solid border-white shadow-sm active:scale-98 transition-transform relative" @click="router.push('/pages/doctor/management/index')">
          <view class="w-48px h-48px rounded-16px bg-gradient-to-br from-[#2BA471] to-[#14C4AD] text-white flex items-center justify-center shadow-md">
            <wd-icon name="user" size="24px" />
          </view>
          <view class="text-16px font-700 text-[#1D2129]">患者管理</view>
          <view class="absolute -top-4px -right-4px bg-[#FF4D4F] text-white text-10px px-6px py-2px rounded-full border-2 border-solid border-white shadow-sm font-700">+3</view>
        </view>
      </view>

      <!-- 项目进度条 -->
      <view class="bg-white rounded-24px p-20px shadow-sm border border-solid border-white mb-24px" @click="router.push('/pages/doctor/stats/index')">
        <view class="flex justify-between items-center mb-16px">
          <view class="text-16px font-700 text-[#1D2129]">项目整体进度</view>
          <view class="text-13px text-[#0052D9] font-500 flex items-center">详情 <wd-icon name="arrow-right" size="12px" /></view>
        </view>
        <view class="h-10px bg-[#F2F3F5] rounded-full overflow-hidden mb-12px">
          <view class="h-full bg-[#0052D9] rounded-full transition-all duration-1000 relative" :style="{ width: `${statsResponse?.data?.completionRate || 0}%` }">
            <view class="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></view>
          </view>
        </view>
        <view class="flex justify-between text-12px">
          <text class="text-[#86909C]">当前招募：{{ statsResponse?.data?.currentEnrolled || 0 }}/{{ statsResponse?.data?.targetEnrolled || 100 }}</text>
          <text class="text-[#86909C]">完成率 <text class="text-[#1D2129] font-700 ml-4px">{{ statsResponse?.data?.completionRate || 0 }}%</text></text>
        </view>
      </view>

      <!-- 待办事项 -->
      <view class="flex justify-between items-center mb-16px px-4px">
        <view class="text-18px font-700 text-[#1D2129]">待办事项 <text v-if="todosResponse?.data?.length > 0" class="text-[#D54941] text-14px ml-4px">({{ todosResponse.data.length }})</text></view>
        <view v-if="enrollTodos.length > 0" class="flex items-center gap-8px">
          <template v-if="!isBatchMode">
            <view class="bg-white text-[#0052D9] border border-solid border-[#B8D4FF] px-12px py-4px rounded-20px text-12px font-700" @click="toggleBatchMode(true)">批量入组</view>
          </template>
          <template v-else>
            <view class="bg-[#F2F3F5] text-[#4E5969] px-12px py-4px rounded-20px text-12px font-700" @click="toggleBatchMode(false)">取消</view>
            <view class="bg-[#0052D9] text-white px-12px py-4px rounded-20px text-12px font-700" @click="handleBatchEnroll">确认入组</view>
          </template>
        </view>
      </view>

      <view v-if="!todosResponse?.data || todosResponse.data.length === 0" class="py-30px text-center text-[#86909C] text-13px bg-white rounded-20px border border-solid border-[#F0F2F5]">
        太棒了，今日没有待处理的事项 🎉
      </view>

      <view v-else class="bg-white rounded-24px p-12px border border-solid border-white shadow-sm">
        <view 
          v-for="(todo, index) in todosResponse.data" 
          :key="todo.id"
          class="p-16px flex items-center relative active:bg-[#F7F8FA] transition-colors"
          :class="{ 'border-b border-solid border-[#F0F2F5]': index !== todosResponse.data.length - 1 }"
          @click="handleTodoClick(todo)"
        >
          <view
            v-if="isBatchMode && todo.type === '入组确认'"
            class="w-20px h-20px rounded-full mr-12px flex-shrink-0 border-2 border-solid flex items-center justify-center text-12px"
            :class="checkedEnrollIds.includes(todo.id) ? 'bg-[#0052D9] border-[#0052D9] text-white' : 'bg-white border-[#C9CDD4] text-transparent'"
          >
            ✓
          </view>
          <view v-else class="w-8px h-8px rounded-full mr-12px flex-shrink-0" :class="[
            todo.priority === 'high' ? 'bg-[#D54941]' : 'bg-[#E37318]'
          ]"></view>
          
          <view class="flex-1">
            <view class="flex justify-between items-center mb-6px">
              <view class="text-15px font-700 text-[#1D2129]">{{ todo.type }}</view>
              <view class="text-11px text-[#86909C]">{{ todo.time }}</view>
            </view>
            <view class="text-13px text-[#4E5969] mb-4px">患者：{{ todo.patient }}</view>
            <view class="text-12px text-[#86909C] line-clamp-1">{{ todo.desc }}</view>
          </view>
          
          <view v-if="!isBatchMode || todo.type !== '入组确认'" class="ml-16px">
            <view class="px-12px py-6px rounded-full bg-[#E6F0FF] text-[#0052D9] text-12px font-600 active:scale-95 transition-transform">去处理</view>
          </view>
        </view>
      </view>

    </view>
  </view>

  <!-- 二维码弹窗 -->
  <wd-popup v-model="showQrModal" custom-style="background: transparent;">
    <view class="w-320px bg-white rounded-32px p-32px 24px text-center shadow-2xl relative overflow-hidden">
      <view class="absolute top-0 left-0 w-full h-8px bg-gradient-to-r from-[#0052D9] to-[#2BA471]"></view>
      <view class="text-14px text-[#86909C] leading-relaxed mb-24px">
        【医生端】专属扫码入组工具<br>通过此码扫入的患者将自动关联至您的名下
      </view>
      <view class="bg-[#F8F9FA] rounded-20px p-24px">
        <view class="text-24px font-700 text-[#1D2129] mb-4px">{{ userStore.info.name }}</view>
        <view class="text-13px text-[#86909C]">{{ userStore.info.title }} | {{ userStore.info.hospital }}</view>
        
        <view class="w-160px h-160px mx-auto my-20px bg-white p-10px rounded-12px shadow-sm">
          <!-- 实际应使用二维码组件，这里用模拟图片替代 -->
          <image src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://junshi.com/enroll" class="w-full h-full" />
        </view>
        
        <view class="text-12px text-[#4E5969] leading-relaxed">
          患者扫描此码即可开始<br>“自主入组”申请流程
        </view>
      </view>
      <view class="mt-24px text-[#86909C] text-24px" @click="showQrModal = false">✕</view>
    </view>
  </wd-popup>
</template>

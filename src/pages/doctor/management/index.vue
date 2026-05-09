<script setup lang="ts">
import { clinicalApi } from '@/api/clinical'

definePage({
  name: 'doctor-management',
  layout: 'tabbar',
  style: { navigationBarTitleText: '患者管理中心' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('doctor-management')
})

const router = useRouter()

const { data: patientsResponse, loading } = useRequest(() => clinicalApi.getPatients())

const recentPatients = computed(() => {
  return patientsResponse.value?.data ? patientsResponse.value.data.slice(0, 4) : []
})
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px relative">
    <view class="absolute top-0 left-0 w-full h-240px bg-gradient-to-b from-[#0052D9] to-transparent z-0"></view>
    
    <view class="relative z-1">
      <wd-navbar title="患者管理中心" fixed placeholder custom-style="background: transparent !important;" title-class="!text-white" />

      <view class="p-16px pt-20px">
        <!-- 四宫格功能区 - 对齐原型彩色圆形背景 -->
        <view class="bg-white/80 backdrop-blur-md rounded-24px shadow-sm border border-solid border-white/50 mb-28px p-24px">
          <view class="grid grid-cols-4 gap-12px">
            <view class="flex flex-col items-center gap-8px active:scale-95 transition-transform" @click="router.push('/pages/patient-list/index?filter=all')">
              <view class="w-56px h-56px bg-gradient-to-br from-[#6699FF] to-[#0052D9] rounded-full flex items-center justify-center text-24px shadow-md border-2 border-solid border-white/30">📋</view>
              <view class="text-12px font-700 text-[#1D2129]">所有患者</view>
            </view>
            <view class="flex flex-col items-center gap-8px active:scale-95 transition-transform" @click="router.push('/pages/patient-list/index?filter=warning')">
              <view class="w-56px h-56px bg-gradient-to-br from-[#FF9F7F] to-[#FF4D4F] rounded-full flex items-center justify-center text-24px shadow-md border-2 border-solid border-white/30">🚦</view>
              <view class="text-12px font-700 text-[#1D2129]">红黄灯患者</view>
            </view>
            <view class="flex flex-col items-center gap-8px active:scale-95 transition-transform" @click="router.push('/pages/doctor/ae-list/index')">
              <view class="w-56px h-56px bg-gradient-to-br from-[#A385FF] to-[#7367F0] rounded-full flex items-center justify-center text-24px shadow-md border-2 border-solid border-white/30">⚠️</view>
              <view class="text-12px font-700 text-[#1D2129]">异常事件</view>
            </view>
            <view class="flex flex-col items-center gap-8px active:scale-95 transition-transform" @click="router.push('/pages/doctor/stats/index')">
              <view class="w-56px h-56px bg-gradient-to-br from-[#6BE675] to-[#2BA471] rounded-full flex items-center justify-center text-24px shadow-md border-2 border-solid border-white/30">📊</view>
              <view class="text-12px font-700 text-[#1D2129]">数据统计</view>
            </view>
          </view>
        </view>

        <!-- 近期患者 -->
        <view class="flex justify-between items-center mb-16px px-4px">
          <view class="text-18px font-700 text-[#1D2129]">近期患者列表</view>
          <view class="text-13px text-[#0052D9] font-600" @click="router.push('/pages/patient-list/index?filter=all')">查看全部 ›</view>
        </view>

        <view v-if="loading" class="py-40px flex justify-center"><wd-loading /></view>

        <view v-else class="flex flex-col gap-16px">
          <view 
            v-for="p in recentPatients" 
            :key="p.id"
            class="bg-white rounded-24px p-20px flex justify-between items-center shadow-sm border border-solid border-white active:scale-98 transition-transform relative overflow-hidden"
            :class="{ '!bg-[#FFF2F2] !border-[#FFD8D8]': p.statusTag === 'danger' }"
            @click="router.push(`/pages/patient-detail/index?id=${p.id}`)"
          >
            <!-- 异常患者高亮左边栏 -->
            <view v-if="p.statusTag === 'danger'" class="absolute left-0 top-0 w-4px h-full bg-[#D54941]"></view>
            
            <view class="flex-1">
              <view class="flex items-center gap-8px mb-6px">
                <text class="text-18px font-800 text-[#1D2129]">{{ p.name }}</text>
                <text class="text-13px text-[#86909C]">{{ p.age }} 岁</text>
              </view>
              <view class="text-13px text-[#86909C]">联系电话：{{ p.phone }}</view>
              <view class="text-13px text-[#86909C] mt-4px">入组日期：{{ p.enrollDate }}</view>
            </view>
            <view class="text-right flex flex-col items-end gap-16px">
              <view class="px-12px py-6px rounded-10px text-12px font-700" :class="[
                p.statusTag === 'success' ? 'bg-[#E8F8E8] text-[#2BA471]' : '',
                p.statusTag === 'warning' ? 'bg-[#FFF2E6] text-[#E37318]' : '',
                p.statusTag === 'danger' ? 'bg-[#FFEBEB] text-[#D54941]' : '',
                p.statusTag === 'info' ? 'bg-[#E6F0FF] text-[#0052D9]' : '',
                p.statusTag === 'muted' ? 'bg-[#F2F3F5] text-[#86909C]' : ''
              ]">
                {{ p.status }}
              </view>
              <view class="text-12px text-[#0052D9] font-700">上次随访 {{ p.lastFollowUp }}</view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

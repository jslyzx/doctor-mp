<script setup lang="ts">
import { doctorApi } from '@/api/doctor'

definePage({
  name: 'doctor-stats',
  style: { navigationBarTitleText: '数据统计' },
})

const router = useRouter()

const { data: stats, loading } = useRequest(doctorApi.getStats)
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-safe">
    <wd-navbar title="项目数据统计" fixed placeholder left-arrow @click-left="router.back()" />

    <view v-if="loading" class="py-40px flex justify-center"><wd-loading /></view>

    <view v-else-if="stats" class="p-16px">
      <!-- 概括指标 -->
      <view class="flex gap-12px mb-20px">
        <view class="flex-1 bg-white rounded-16px p-16px text-center shadow-sm border border-solid border-[#F0F2F5]">
          <view class="text-24px font-700 text-[#1D2129]">{{ stats.totalEnrolled }}</view>
          <view class="text-12px text-[#86909C] mt-4px">累计入组</view>
        </view>
        <view class="flex-1 bg-white rounded-16px p-16px text-center shadow-sm border border-solid border-[#F0F2F5]">
          <view class="text-24px font-700 text-[#0052D9]">{{ stats.completionRate }}%</view>
          <view class="text-12px text-[#86909C] mt-4px">随访完成率</view>
        </view>
        <view class="flex-1 bg-white rounded-16px p-16px text-center shadow-sm border border-solid border-[#F0F2F5]">
          <view class="text-24px font-700 text-[#D54941]">{{ stats.dropoutRate }}%</view>
          <view class="text-12px text-[#86909C] mt-4px">脱落率</view>
        </view>
      </view>

      <!-- 患者状态分布 (模拟图表) -->
      <view class="bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5] mb-20px">
        <view class="flex justify-between items-center mb-20px">
          <view class="text-15px font-700 text-[#1D2129]">患者状态分布</view>
          <view class="text-11px text-[#86909C]">单位：人</view>
        </view>

        <view class="flex items-end justify-around h-160px bg-black/2 rounded-12px py-20px px-4px relative">
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.enrolled }}</view>
            <view class="w-24px bg-[#0052D9] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-100px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">入组</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.exit }}</view>
            <view class="w-24px bg-[#86909C] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-30px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">出组</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.meds }}</view>
            <view class="w-24px bg-[#2BA471] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-75px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">用药中</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.reduce }}</view>
            <view class="w-24px bg-[#FF9F43] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-15px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">减量</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.adjust }}</view>
            <view class="w-24px bg-[#7367F0] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-20px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">方案调整</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.stop }}</view>
            <view class="w-24px bg-[#4E5969] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-10px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">停药</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.red }}</view>
            <view class="w-24px bg-[#D54941] rounded-t-6px shadow-[0_0_10px_rgba(213,73,65,0.4)] h-8px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">红灯</view>
          </view>
          <view class="w-1/8 flex flex-col items-center z-10">
            <view class="text-11px text-[#1D2129] font-600 mb-4px">{{ stats.statusDistribution.yellow }}</view>
            <view class="w-24px bg-[#E37318] rounded-t-6px shadow-[0_4px_10px_rgba(0,0,0,0.1)] h-16px"></view>
            <view class="text-10px text-[#86909C] mt-8px whitespace-nowrap scale-90 origin-top">黄灯</view>
          </view>
        </view>

        <view class="mt-24px pt-16px border-t border-solid border-[#F0F2F5] flex justify-around text-center">
          <view>
            <view class="text-16px font-700 text-[#0052D9]">125</view>
            <view class="text-10px text-[#86909C] mt-4px">活跃患者</view>
          </view>
          <view class="w-1px bg-[#F0F2F5]"></view>
          <view>
            <view class="text-16px font-700 text-[#E37318]">29</view>
            <view class="text-10px text-[#86909C] mt-4px">今日新增</view>
          </view>
          <view class="w-1px bg-[#F0F2F5]"></view>
          <view>
            <view class="text-16px font-700 text-[#0052D9]">94.2%</view>
            <view class="text-10px text-[#86909C] mt-4px">依从指数</view>
          </view>
        </view>
      </view>

      <!-- 随访阶段完成率 -->
      <view class="bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5]">
        <view class="text-15px font-700 text-[#1D2129] mb-16px">随访阶段完成率</view>
        <view class="flex items-center justify-around">
          <view class="relative w-120px h-120px rounded-full flex items-center justify-center bg-[conic-gradient(#0052D9_0%_80.5%,#E5E6EB_80.5%_100%)]">
            <view class="absolute w-80px h-80px bg-white rounded-full flex items-center justify-center">
              <text class="text-20px font-700 text-[#0052D9]">80.5%</text>
            </view>
          </view>
          <view class="text-13px text-[#4E5969]">
            <view class="flex items-center gap-8px mb-12px">
              <view class="w-10px h-10px bg-[#0052D9] rounded-full"></view>
              <text>已完成随访: 124人</text>
            </view>
            <view class="flex items-center gap-8px">
              <view class="w-10px h-10px bg-[#E5E6EB] rounded-full"></view>
              <text>进行中/逾期: 30人</text>
            </view>
          </view>
        </view>
      </view>

    </view>
  </view>
</template>

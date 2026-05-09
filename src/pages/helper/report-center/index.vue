<script setup lang="ts">
import { helperApi } from '@/api/helper'

definePage({
  name: 'helper-report-center',
  layout: 'tabbar',
  style: { navigationBarTitleText: '数据报表' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('helper-report-center')
})

const { data: stats, loading } = useRequest(helperApi.getStats)

const currentTab = ref('weekly')

const tabs = [
  { label: '周报', value: 'weekly' },
  { label: '月报', value: 'monthly' },
  { label: '中心对比', value: 'compare' },
]
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px flex flex-col">
    <wd-navbar title="数据分析报表" fixed placeholder />

    <view class="bg-[#2BA471] text-white p-20px rounded-b-32px shadow-md mb-20px">
      <view class="text-16px font-700 mb-16px">华东大区项目进展</view>
      <view class="flex justify-between items-end">
        <view>
          <view class="text-32px font-800">{{ stats?.totalPatients || 0 }}</view>
          <view class="text-12px text-white/80 mt-4px">累计入组患者总数</view>
        </view>
        <view class="text-right">
          <view class="text-20px font-700">{{ stats?.monthlyEnrolled || 0 }}</view>
          <view class="text-12px text-white/80 mt-4px">本月新增入组</view>
        </view>
      </view>
    </view>

    <view class="px-16px">
      <!-- 选项卡 -->
      <view class="flex bg-[#E5E6EB] p-4px rounded-12px mb-20px">
        <view 
          v-for="tab in tabs" :key="tab.value"
          class="flex-1 text-center py-8px rounded-8px text-14px font-600 transition-all" 
          :class="currentTab === tab.value ? 'bg-white shadow-sm text-[#2BA471]' : 'text-[#86909C]'" 
          @click="currentTab = tab.value"
        >
          {{ tab.label }}
        </view>
      </view>

      <view v-if="loading" class="py-40px flex justify-center"><wd-loading /></view>

      <view v-else class="flex flex-col gap-20px">
        <!-- 核心指标卡片 -->
        <view class="grid grid-cols-2 gap-12px">
          <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]">
            <view class="flex items-center gap-8px mb-12px">
              <view class="w-8px h-8px bg-[#2BA471] rounded-full"></view>
              <view class="text-14px font-600 text-[#1D2129]">按时随访率</view>
            </view>
            <view class="text-24px font-800 text-[#1D2129]">96.5%</view>
            <view class="text-12px text-[#2BA471] mt-4px font-600">↑ 1.2% 较上周</view>
          </view>
          <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]">
            <view class="flex items-center gap-8px mb-12px">
              <view class="w-8px h-8px bg-[#E37318] rounded-full"></view>
              <view class="text-14px font-600 text-[#1D2129]">平均脱落率</view>
            </view>
            <view class="text-24px font-800 text-[#1D2129]">3.2%</view>
            <view class="text-12px text-[#E37318] mt-4px font-600">↓ 0.5% 较上周</view>
          </view>
        </view>

        <!-- 任务完成情况分布 -->
        <view class="bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5]">
          <view class="text-16px font-700 text-[#1D2129] mb-20px">本周任务完成类型</view>
          
          <view class="flex flex-col gap-16px">
            <view>
              <view class="flex justify-between text-13px mb-8px">
                <text class="text-[#4E5969]">现场入组确认 (12次)</text>
                <text class="font-600 text-[#1D2129]">35%</text>
              </view>
              <view class="h-8px bg-[#F2F3F5] rounded-full overflow-hidden">
                <view class="h-full bg-[#2BA471] rounded-full" style="width: 35%"></view>
              </view>
            </view>
            <view>
              <view class="flex justify-between text-13px mb-8px">
                <text class="text-[#4E5969]">首周期患者教育 (15次)</text>
                <text class="font-600 text-[#1D2129]">40%</text>
              </view>
              <view class="h-8px bg-[#F2F3F5] rounded-full overflow-hidden">
                <view class="h-full bg-[#0052D9] rounded-full" style="width: 40%"></view>
              </view>
            </view>
            <view>
              <view class="flex justify-between text-13px mb-8px">
                <text class="text-[#4E5969]">异常事件处理备案 (5次)</text>
                <text class="font-600 text-[#1D2129]">15%</text>
              </view>
              <view class="h-8px bg-[#F2F3F5] rounded-full overflow-hidden">
                <view class="h-full bg-[#E37318] rounded-full" style="width: 15%"></view>
              </view>
            </view>
            <view>
              <view class="flex justify-between text-13px mb-8px">
                <text class="text-[#4E5969]">失访召回与电访 (3次)</text>
                <text class="font-600 text-[#1D2129]">10%</text>
              </view>
              <view class="h-8px bg-[#F2F3F5] rounded-full overflow-hidden">
                <view class="h-full bg-[#D54941] rounded-full" style="width: 10%"></view>
              </view>
            </view>
          </view>
        </view>

        <!-- 质量预警 -->
        <view class="bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5]">
          <view class="flex justify-between items-center mb-16px">
            <view class="text-16px font-700 text-[#1D2129]">数据质量预警</view>
            <view class="bg-[#FFEBEB] text-[#D54941] text-11px px-8px py-2px rounded-4px font-600">本周发现 2 项</view>
          </view>
          <view class="bg-[#F9FAFB] p-12px rounded-12px flex gap-12px mb-12px border border-solid border-[#E5E6EB]">
            <view class="text-20px">📑</view>
            <view>
              <view class="text-14px font-700 text-[#1D2129] mb-4px">知情同意书漏签项目</view>
              <view class="text-12px text-[#4E5969]">系统核查发现 2 份电子档案扫描件与纸质原件页数不符，请复核。</view>
            </view>
          </view>
          <view class="bg-[#F9FAFB] p-12px rounded-12px flex gap-12px border border-solid border-[#E5E6EB]">
            <view class="text-20px">⏱️</view>
            <view>
              <view class="text-14px font-700 text-[#1D2129] mb-4px">随访超窗预警</view>
              <view class="text-12px text-[#4E5969]">预计下周有 5 名患者面临随访超窗风险，建议提前预约电访。</view>
            </view>
          </view>
        </view>
      </view>

    </view>
  </view>
</template>

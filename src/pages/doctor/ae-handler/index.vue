<script setup lang="ts">
import { doctorApi } from '@/api/doctor'

definePage({
  name: 'doctor-ae-handler',
  style: { navigationBarTitleText: 'AE/SAE 处理' },
})

const router = useRouter()

const formData = reactive({
  grade: '2 级 (中度)',
  relation: '可能相关',
  action: '无需特殊处理',
  remark: ''
})

const grades = ['1 级 (轻度)', '2 级 (中度)', '3 级 (重度)', '4 级 (危及生命)', '5 级 (死亡相关)']
const relations = ['无关', '可能无关', '可能相关', '肯定相关']
const actions = ['无需特殊处理', '针对性给药', '试验药减量', '暂停给药']

const submitHandler = async () => {
  await doctorApi.handleAE(formData)
  uni.showToast({ title: '处理结果已上报', icon: 'success' })
  setTimeout(() => {
    router.back()
  }, 1000)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-safe">
    <wd-navbar title="AE/SAE 事件处理" fixed placeholder left-arrow @click-left="router.back()" />

    <view class="p-16px">
      <!-- 事件摘要 -->
      <view class="bg-white rounded-16px p-20px shadow-sm border-l-4 border-solid border-l-[#D54941] mb-20px">
        <view class="text-13px text-[#86909C] mb-8px">上报患者：沈传浩 (JS-2024-001)</view>
        <view class="text-18px font-700 text-[#D54941]">不良事件：2 级皮疹 (瘙痒)</view>
        <view class="text-14px text-[#4E5969] mt-8px">发生日期：2024-04-18</view>
      </view>

      <!-- 处理表单 -->
      <view class="bg-white rounded-16px p-20px shadow-sm border border-solid border-[#F0F2F5] mb-24px">
        
        <view class="mb-24px">
          <view class="text-15px font-700 text-[#1D2129] mb-12px">1. 不良事件等级 (CTCAE 5.0)</view>
          <view class="flex flex-wrap gap-10px">
            <view 
              v-for="g in grades" :key="g"
              class="px-16px py-10px rounded-12px text-14px border-2 border-solid transition-colors"
              :class="formData.grade === g ? 'bg-[#E6F0FF] text-[#0052D9] border-[#0052D9] font-600' : 'bg-[#F2F3F5] text-[#4E5969] border-transparent'"
              @click="formData.grade = g"
            >
              {{ g }}
            </view>
          </view>
        </view>

        <view class="mb-24px">
          <view class="text-15px font-700 text-[#1D2129] mb-12px">2. 与试验药物相关性</view>
          <view class="flex flex-wrap gap-10px">
            <view 
              v-for="r in relations" :key="r"
              class="px-16px py-10px rounded-12px text-14px border-2 border-solid transition-colors"
              :class="formData.relation === r ? 'bg-[#E6F0FF] text-[#0052D9] border-[#0052D9] font-600' : 'bg-[#F2F3F5] text-[#4E5969] border-transparent'"
              @click="formData.relation = r"
            >
              {{ r }}
            </view>
          </view>
        </view>

        <view class="mb-24px">
          <view class="text-15px font-700 text-[#1D2129] mb-12px">3. 处理意见与总结</view>
          <view class="flex flex-wrap gap-10px mb-16px">
            <view 
              v-for="a in actions" :key="a"
              class="px-16px py-10px rounded-12px text-14px border-2 border-solid transition-colors"
              :class="formData.action === a ? 'bg-[#E6F0FF] text-[#0052D9] border-[#0052D9] font-600' : 'bg-[#F2F3F5] text-[#4E5969] border-transparent'"
              @click="formData.action = a"
            >
              {{ a }}
            </view>
          </view>
          <textarea 
            v-model="formData.remark"
            placeholder="如有额外说明请补充..."
            class="w-full bg-[#F9FAFB] border border-solid border-[#E5E6EB] rounded-12px p-12px text-14px box-border h-100px focus:border-[#0052D9] focus:bg-white transition-colors"
          />
        </view>

      </view>

      <view class="px-16px">
        <wd-button size="large" custom-class="!bg-[#0052D9] !border-none !rounded-24px !h-48px !text-16px !font-600 shadow-lg shadow-blue-500/30" @click="submitHandler">
          提交处理决定
        </wd-button>
        <view class="text-center text-12px text-[#86909C] mt-16px">提交后将同步至项目专员端进行备案</view>
      </view>
    </view>
  </view>
</template>

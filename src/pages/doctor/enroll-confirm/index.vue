<script setup lang="ts">
import { doctorApi } from '@/api/doctor'

definePage({
  name: 'doctor-enroll-confirm',
  style: { navigationBarTitleText: '入组确认' },
})

const route = useRoute()
const router = useRouter()
const taskId = route.query.id as string

const { data: task, loading } = useRequest(() => doctorApi.getEnrollTask(taskId))

const isRejecting = ref(false)
const rejectReason = ref('')

const handleReject = () => {
  if (!isRejecting.value) {
    isRejecting.value = true
    return
  }
  isRejecting.value = false
  rejectReason.value = ''
}

const handleConfirm = async () => {
  if (isRejecting.value) {
    if (!rejectReason.value.trim()) {
      uni.showToast({ title: '请填写拒绝原因', icon: 'none' })
      return
    }
    await doctorApi.rejectEnroll(taskId, rejectReason.value)
    uni.showToast({ title: '已拒绝入组', icon: 'success' })
  } else {
    await doctorApi.confirmEnroll(taskId)
    uni.showToast({ title: '入组确认成功', icon: 'success' })
  }
  
  setTimeout(() => {
    router.back()
  }, 1000)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-safe">
    <wd-navbar title="入组信息确认" fixed placeholder left-arrow @click-left="router.back()" />

    <view v-if="loading" class="py-40px flex justify-center"><wd-loading /></view>

    <view v-else-if="task" class="p-16px">
      <!-- 患者信息头部 -->
      <view class="bg-white rounded-20px p-24px mb-20px shadow-sm border border-solid border-[#F0F2F5]">
        <view class="flex justify-between items-center border-b border-solid border-[#F0F2F5] pb-16px mb-16px">
          <view class="text-20px font-800 text-[#1D2129]">{{ task.patient }}</view>
          <view class="bg-[#FFF2E6] text-[#E37318] px-8px py-4px rounded-6px text-12px font-600">待确认</view>
        </view>
        <view class="grid grid-cols-2 gap-y-16px gap-x-16px">
          <view>
            <view class="text-12px text-[#86909C] mb-4px">性别</view>
            <view class="text-15px font-600 text-[#1D2129]">{{ task.gender }}</view>
          </view>
          <view>
            <view class="text-12px text-[#86909C] mb-4px">年龄</view>
            <view class="text-15px font-600 text-[#1D2129]">{{ task.age }} 岁</view>
          </view>
          <view>
            <view class="text-12px text-[#86909C] mb-4px">联系电话</view>
            <view class="text-15px font-600 text-[#0052D9]">{{ task.phone || '-' }}</view>
          </view>
          <view>
            <view class="text-12px text-[#86909C] mb-4px">主要诊断</view>
            <view class="text-15px font-600 text-[#1D2129]">{{ task.diagnosis }}</view>
          </view>
          <view class="col-span-2">
            <view class="text-12px text-[#86909C] mb-4px">居住地址</view>
            <view class="text-14px font-600 text-[#1D2129]">{{ task.address || '-' }}</view>
          </view>
          <view>
            <view class="text-12px text-[#86909C] mb-4px">分期</view>
            <view class="text-15px font-600 text-[#1D2129]">{{ task.stage }}</view>
          </view>
          <view>
            <view class="text-12px text-[#86909C] mb-4px">提交专员</view>
            <view class="text-15px font-600 text-[#1D2129]">{{ task.helper }}</view>
          </view>
          <view class="col-span-2">
            <view class="text-12px text-[#86909C] mb-4px">提交时间</view>
            <view class="text-15px font-600 text-[#1D2129]">{{ task.submitTime }}</view>
          </view>
        </view>
      </view>

      <!-- 患者提交资料附件 -->
      <view class="bg-white rounded-20px p-24px mb-20px shadow-sm border border-solid border-[#F0F2F5]">
        <view class="text-16px font-700 text-[#1D2129] mb-16px flex items-center gap-8px">
          <wd-icon name="file" size="20px" color="#0052D9" />
          患者提交资料附件
        </view>

        <view class="space-y-20px">
          <!-- 身份与诊断 -->
          <view class="grid grid-cols-2 gap-12px">
            <view v-if="task.idCardPhoto" @click="uni.previewImage({ urls: [task.idCardPhoto] })">
              <view class="text-12px text-[#86909C] mb-8px">身份证正面</view>
              <image :src="task.idCardPhoto" class="w-full h-100px rounded-12px border border-solid border-[#F0F2F5] bg-[#F7F8FA]" mode="aspectFill" />
            </view>
            <view v-if="task.diagnosisPhoto" @click="uni.previewImage({ urls: [task.diagnosisPhoto] })">
              <view class="text-12px text-[#86909C] mb-8px">诊断证明</view>
              <image :src="task.diagnosisPhoto" class="w-full h-100px rounded-12px border border-solid border-[#F0F2F5] bg-[#F7F8FA]" mode="aspectFill" />
            </view>
          </view>

          <!-- 知情同意书 -->
          <view v-if="task.consentPhotos && task.consentPhotos.length">
            <view class="text-12px text-[#86909C] mb-8px">知情同意书 ({{ task.consentPhotos.length }} 页)</view>
            <scroll-view scroll-x class="whitespace-nowrap">
              <view class="inline-flex gap-12px">
                <image 
                  v-for="(img, i) in task.consentPhotos" 
                  :key="i" 
                  :src="img" 
                  class="w-80px h-110px rounded-12px border border-solid border-[#F0F2F5] bg-[#F7F8FA] flex-shrink-0" 
                  mode="aspectFill"
                  @click="uni.previewImage({ urls: task.consentPhotos, current: img })"
                />
              </view>
            </scroll-view>
          </view>
        </view>
      </view>

      <!-- 确认卡片 -->
      <view class="bg-white rounded-20px p-24px shadow-sm border border-solid border-[#F0F2F5]">
        <view class="text-16px font-700 text-[#1D2129] mb-12px">审核意见</view>
        <view class="text-13px text-[#4E5969] leading-relaxed mb-20px">请核对患者病历资料是否符合项目入排标准。如不符合，请说明具体拒绝原因。</view>

        <!-- 拒绝原因输入框（带动画过渡） -->
        <view v-show="isRejecting" class="mb-20px transition-all origin-top" :class="isRejecting ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 h-0'">
          <view class="text-14px font-600 text-[#D54941] mb-10px">拒绝原因 <text class="text-[#D54941]">*</text></view>
          <textarea 
            v-model="rejectReason" 
            placeholder="请输入拒绝入组的具体理由（如：不符合入选标准第 3 条...）" 
            class="w-full bg-[#F9FAFB] border border-solid border-[#E5E6EB] rounded-12px p-12px text-14px box-border h-100px focus:border-[#D54941] focus:bg-white transition-colors"
          />
        </view>

        <view class="flex gap-12px mt-30px">
          <view 
            class="flex-1 h-48px rounded-24px flex items-center justify-center font-600 text-15px border border-solid transition-colors"
            :class="isRejecting ? 'bg-[#F9FAFB] border-[#E5E6EB] text-[#86909C]' : 'bg-white border-[#D54941] text-[#D54941]'"
            @click="handleReject"
          >
            {{ isRejecting ? '取消拒绝' : '拒绝入组' }}
          </view>
          <view 
            class="flex-[2] h-48px rounded-24px flex items-center justify-center font-600 text-15px text-white transition-colors"
            :class="isRejecting ? 'bg-[#D54941]' : 'bg-gradient-to-r from-[#0052D9] to-[#002B80]'"
            @click="handleConfirm"
          >
            {{ isRejecting ? '确认拒绝' : '确认入组' }}
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

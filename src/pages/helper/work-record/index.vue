<script setup lang="ts">
definePage({
  name: 'helper-work-record',
  style: { navigationBarTitleText: '工作纪实' },
})

const router = useRouter()
const uploaded = ref(false)

function submit() {
  uni.showToast({ title: '纪实已归档', icon: 'success' })
  setTimeout(() => router.back(), 500)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="工作纪实" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] mb-16px">
        <wd-input label="地点" placeholder="门诊/病房/电话随访" clearable />
        <wd-input label="对象" placeholder="患者姓名或任务编号" clearable />
        <wd-textarea label="纪实内容" placeholder="记录现场协助、资料核对、患者沟通等内容" :maxlength="500" clearable />
      </view>
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] flex justify-between items-center mb-20px">
        <view>
          <view class="text-16px font-700 text-[#1D2129]">附件影像</view>
          <view class="text-12px text-[#86909C] mt-4px">{{ uploaded ? '已上传 1 张' : '支持现场照片或资料截图' }}</view>
        </view>
        <wd-button size="small" @click="uploaded = true">{{ uploaded ? '重新上传' : '上传' }}</wd-button>
      </view>
      <wd-button type="primary" size="large" block @click="submit">提交纪实</wd-button>
    </view>
  </view>
</template>

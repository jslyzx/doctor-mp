<script setup lang="ts">
definePage({
  name: 'helper-enroll-form',
  style: { navigationBarTitleText: '现场入组' },
})

const router = useRouter()
const form = reactive({ name: '', phone: '', disease: '', doctor: '黄晓雅', remark: '' })

function submit() {
  uni.showToast({ title: '入组申请已提交', icon: 'success' })
  setTimeout(() => router.back(), 500)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="现场入组" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5]">
        <wd-input v-model="form.name" label="患者姓名" placeholder="请输入患者姓名" clearable />
        <wd-input v-model="form.phone" label="手机号" placeholder="请输入手机号" clearable />
        <wd-input v-model="form.disease" label="诊断" placeholder="请输入诊断信息" clearable />
        <wd-input v-model="form.doctor" label="医生" placeholder="请选择主治医生" clearable />
        <wd-textarea v-model="form.remark" label="备注" placeholder="补充筛选信息" clearable />
      </view>
      <view class="mt-20px">
        <wd-button type="success" size="large" block @click="submit">提交入组申请</wd-button>
      </view>
    </view>
  </view>
</template>

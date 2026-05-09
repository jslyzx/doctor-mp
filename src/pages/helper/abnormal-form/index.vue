<script setup lang="ts">
definePage({
  name: 'helper-abnormal-form',
  style: { navigationBarTitleText: '异常回流' },
})

const router = useRouter()
const level = ref('AE')

function submit() {
  uni.showToast({ title: '异常已上报', icon: 'success' })
  setTimeout(() => router.back(), 500)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="异常回流" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-[#FFEBEB] border border-solid border-[#D54941]/20 rounded-16px p-16px text-[#D54941] text-13px mb-16px">
        患者反馈疑似 AE/SAE 时，请记录关键信息并同步医生端处理。
      </view>
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] mb-16px">
        <wd-input label="患者" placeholder="请选择或输入患者" clearable />
        <wd-radio-group v-model="level" cell>
          <wd-radio value="AE">AE</wd-radio>
          <wd-radio value="SAE">SAE</wd-radio>
        </wd-radio-group>
        <wd-textarea label="症状描述" placeholder="症状、发生时间、当前处理措施" :maxlength="500" clearable />
      </view>
      <wd-button type="warning" size="large" block @click="submit">提交医生处理</wd-button>
    </view>
  </view>
</template>

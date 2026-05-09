<script setup lang="ts">
definePage({
  name: 'helper-recall-form',
  style: { navigationBarTitleText: '失访召回' },
})

const router = useRouter()
const result = ref('已接通')

function submit() {
  uni.showToast({ title: '召回记录已提交', icon: 'success' })
  setTimeout(() => router.back(), 500)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="失访召回" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] mb-16px">
        <wd-input label="患者" model-value="张允" readonly />
        <wd-input label="联系电话" model-value="138****2099" readonly />
        <wd-radio-group v-model="result" cell>
          <wd-radio value="已接通">已接通</wd-radio>
          <wd-radio value="未接通">未接通</wd-radio>
          <wd-radio value="需改期">需改期</wd-radio>
        </wd-radio-group>
      </view>
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] mb-20px">
        <wd-textarea placeholder="填写召回过程和后续计划" :maxlength="300" clearable />
      </view>
      <wd-button type="warning" size="large" block @click="submit">保存召回结果</wd-button>
    </view>
  </view>
</template>

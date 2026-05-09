<script setup lang="ts">
definePage({
  name: 'helper-edu-form',
  style: { navigationBarTitleText: '首周期教育' },
})

const router = useRouter()
const checked = ref<string[]>([])
const items = ['用药时间与剂量确认', 'AE/SAE 上报路径', '随访计划告知', '患者资料补充提醒']

function submit() {
  uni.showToast({ title: '教育记录已保存', icon: 'success' })
  setTimeout(() => router.back(), 500)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="首周期教育" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] mb-16px">
        <view class="text-16px font-700 text-[#1D2129] mb-12px">教育清单</view>
        <wd-checkbox-group v-model="checked">
          <view v-for="item in items" :key="item" class="py-8px">
            <wd-checkbox :value="item">{{ item }}</wd-checkbox>
          </view>
        </wd-checkbox-group>
      </view>
      <view class="bg-white rounded-16px p-20px border border-solid border-[#F0F2F5] mb-20px">
        <wd-textarea placeholder="填写患者理解情况、需再次提醒事项" :maxlength="300" clearable />
      </view>
      <wd-button type="primary" size="large" block @click="submit">完成教育记录</wd-button>
    </view>
  </view>
</template>

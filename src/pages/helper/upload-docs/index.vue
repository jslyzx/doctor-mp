<script setup lang="ts">
definePage({
  name: 'helper-upload-docs',
  style: { navigationBarTitleText: '材料上传' },
})

const router = useRouter()
const files = ref<Record<string, string>>({})
const docTypes = [
  { key: 'idcard', title: '身份证件', desc: '正反面或患者授权影像' },
  { key: 'diagnosis', title: '诊断证明', desc: '病理/影像/出院小结' },
  { key: 'consent', title: '知情同意书', desc: '患者签字页与医生签字页' },
  { key: 'prescription', title: '处方/用药单', desc: '首剂或当前周期用药凭证' },
]

function mockUpload(key: string) {
  files.value[key] = '已上传'
  uni.showToast({ title: '上传成功', icon: 'success' })
}

function submit() {
  uni.showToast({ title: '资料已提交', icon: 'success' })
  setTimeout(() => router.back(), 500)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-32px">
    <wd-navbar title="入组材料上传" fixed placeholder left-arrow @click-left="router.back()" />
    <view class="p-16px">
      <view class="bg-[#E8F8E8] border border-solid border-[#2BA471]/20 rounded-16px p-16px text-[#2BA471] text-13px mb-16px">
        专员可代患者补充入组资料，提交后流转至医生端进行入组确认。
      </view>
      <view class="flex flex-col gap-12px mb-20px">
        <view v-for="doc in docTypes" :key="doc.key" class="bg-white rounded-16px p-18px border border-solid border-[#F0F2F5] flex justify-between items-center">
          <view>
            <view class="text-16px font-700 text-[#1D2129]">{{ doc.title }}</view>
            <view class="text-12px text-[#86909C] mt-4px">{{ doc.desc }}</view>
          </view>
          <wd-button size="small" :type="files[doc.key] ? 'success' : 'primary'" @click="mockUpload(doc.key)">
            {{ files[doc.key] || '上传' }}
          </wd-button>
        </view>
      </view>
      <wd-button type="success" size="large" block @click="submit">提交医生审核</wd-button>
    </view>
  </view>
</template>

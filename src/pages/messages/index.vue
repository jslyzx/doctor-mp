<script setup lang="ts">
import { clinicalApi } from '@/api/clinical'

definePage({
  name: 'messages',
  style: { navigationBarTitleText: '消息中心' },
})

const router = useRouter()

const { data: messages, loading } = useRequest(clinicalApi.getMessages)

const markAllRead = () => {
  if (messages.value) {
    messages.value.forEach((m: any) => m.unread = false)
    uni.showToast({ title: '已全部标记为已读', icon: 'success' })
  }
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-20px">
    <wd-navbar title="消息中心" fixed placeholder left-arrow @click-left="router.back()" />

    <view class="p-16px">
      <view class="flex justify-between items-center mb-16px px-4px">
        <text class="text-13px text-[#86909C]">共 {{ messages?.length || 0 }} 条新消息</text>
        <text class="text-13px text-[#0052D9] font-600" @click="markAllRead">全部已读</text>
      </view>

      <view v-if="loading" class="py-40px flex justify-center">
        <wd-loading />
      </view>

      <view v-else-if="messages?.length === 0" class="py-40px text-center text-[#86909C] text-14px">
        暂无消息
      </view>

      <view v-else class="flex flex-col gap-12px">
        <view 
          v-for="msg in messages" 
          :key="msg.id"
          class="bg-white/80 backdrop-blur-md rounded-20px p-18px flex border border-solid border-white/50 shadow-sm relative active:scale-98 transition-transform"
        >
          <view v-if="msg.unread" class="absolute top-18px right-18px w-8px h-8px bg-[#D54941] rounded-full"></view>
          
          <view class="w-44px h-44px rounded-12px flex items-center justify-center text-20px mr-14px flex-shrink-0" :class="[
            msg.color === 'bg-green' ? 'bg-[#E8F8E8] text-[#2BA471]' : '',
            msg.color === 'bg-blue' ? 'bg-[#E6F0FF] text-[#0052D9]' : '',
            msg.color === 'bg-rose' ? 'bg-[#FFEBEB] text-[#D54941]' : '',
            msg.color === 'bg-purple' ? 'bg-[#F3E8FF] text-[#7367F0]' : ''
          ]">
            {{ msg.icon }}
          </view>
          
          <view class="flex-1">
            <view class="font-700 text-[#1D2129] text-15px mb-4px">{{ msg.title }}</view>
            <view class="text-13px text-[#4E5969] leading-relaxed line-clamp-2">{{ msg.desc }}</view>
            <view class="text-11px text-[#86909C] mt-6px">{{ msg.time }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

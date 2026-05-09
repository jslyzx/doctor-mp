<script setup lang="ts">
import { useUserStore } from '@/store/userStore'
import { clinicalApi } from '@/api/clinical'

definePage({
  name: 'helper-my',
  layout: 'tabbar',
  style: { navigationBarTitleText: '个人中心' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('helper-my')
})

const router = useRouter()
const userStore = useUserStore()

const { data: messages } = useRequest(clinicalApi.getMessages)
const unreadCount = computed(() => messages.value?.filter((m: any) => m.unread).length || 0)

const handleLogout = () => {
  uni.showModal({
    title: '退出登录',
    content: '确定要退出当前账号吗？',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
        router.replaceAll('/pages/login/index')
      }
    }
  })
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px">
    <view class="bg-gradient-to-r from-[#2BA471] to-[#1D7F55] px-20px pt-60px pb-40px text-white rounded-b-32px mb-24px shadow-lg relative overflow-hidden">
      <view class="absolute right-[-20px] top-10px text-100px opacity-10">💻</view>
      <view class="flex items-center gap-16px relative z-1">
        <image :src="userStore.info.avatar" class="w-72px h-72px rounded-full border-3 border-solid border-white/30" />
        <view>
          <view class="text-22px font-700 mb-4px">{{ userStore.info.name }}</view>
          <view class="text-13px text-white/80">工号：{{ userStore.info.id }} | {{ userStore.info.title }}</view>
        </view>
      </view>
    </view>

    <view class="px-16px">
      <!-- 积分与等级卡片 -->
      <view class="bg-gradient-to-r from-[#FFE8D6] to-[#FFD8B8] rounded-20px p-20px mb-16px shadow-sm border border-solid border-[#F0F2F5] flex justify-between items-center relative overflow-hidden">
        <view class="absolute right-[-10px] top-10px text-60px opacity-20">⭐</view>
        <view class="relative z-1">
          <view class="text-14px font-700 text-[#D54941] mb-4px">高级临床专员 V3</view>
          <view class="text-12px text-[#E37318]">距下一级还需 120 经验值</view>
        </view>
        <view class="relative z-1 text-right">
          <view class="text-24px font-800 text-[#D54941]">1,280</view>
          <view class="text-11px text-[#D54941]/80">当前积分</view>
        </view>
      </view>

      <view class="bg-white rounded-20px overflow-hidden shadow-sm border border-solid border-[#F0F2F5] mb-16px">
        <view class="flex justify-between items-center px-20px py-18px border-b border-solid border-[#F7F8FA]">
          <view class="flex items-center gap-12px text-15px text-[#1D2129] font-600">
            <text class="text-20px">🏢</text> 所属中心
          </view>
          <view class="text-14px text-[#86909C]">{{ userStore.info.center }}</view>
        </view>
        <view class="flex justify-between items-center px-20px py-18px">
          <view class="flex items-center gap-12px text-15px text-[#1D2129] font-600">
            <text class="text-20px">🏥</text> 驻点医院
          </view>
          <view class="text-14px text-[#86909C]">{{ userStore.info.hospital }}</view>
        </view>
      </view>

      <view class="bg-white rounded-20px overflow-hidden shadow-sm border border-solid border-[#F0F2F5] mb-24px">
        <view class="flex justify-between items-center px-20px py-18px border-b border-solid border-[#F7F8FA] active:bg-[#F9FAFB] transition-colors" @click="router.push('/pages/messages/index')">
          <view class="flex items-center gap-12px text-15px text-[#1D2129]">
            <text class="text-20px">🔔</text> 消息中心
          </view>
          <view class="flex items-center gap-8px">
            <view v-if="unreadCount > 0" class="bg-[#D54941] text-white text-10px px-6px py-2px rounded-10px">{{ unreadCount }}</view>
            <text class="text-[#CBCDD1]">›</text>
          </view>
        </view>
        <view class="flex justify-between items-center px-20px py-18px border-b border-solid border-[#F7F8FA] active:bg-[#F9FAFB] transition-colors">
          <view class="flex items-center gap-12px text-15px text-[#1D2129]">
            <text class="text-20px">📞</text> 投诉与建议
          </view>
          <view class="flex items-center gap-8px">
            <text class="text-[#CBCDD1]">›</text>
          </view>
        </view>
        <view class="flex justify-between items-center px-20px py-18px active:bg-[#F9FAFB] transition-colors">
          <view class="flex items-center gap-12px text-15px text-[#1D2129]">
            <text class="text-20px">⚙️</text> 系统设置
          </view>
          <view class="flex items-center gap-8px">
            <text class="text-[#CBCDD1]">›</text>
          </view>
        </view>
      </view>

      <view class="bg-white rounded-20px overflow-hidden shadow-sm border border-solid border-[#F0F2F5]">
        <view class="flex justify-center items-center px-20px py-18px active:bg-[#F9FAFB] transition-colors" @click="handleLogout">
          <view class="text-15px font-700 text-[#D54941]">退出登录</view>
        </view>
      </view>
    </view>
  </view>
</template>

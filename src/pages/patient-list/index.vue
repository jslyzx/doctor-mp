<script setup lang="ts">
import { clinicalApi } from '@/api/clinical'
import { useUserStore } from '@/store/userStore'

definePage({
  name: 'patient-list',
  layout: 'tabbar',
  style: { navigationBarTitleText: '患者列表' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('patient-list')
})

const userStore = useUserStore()
const router = useRouter()
const route = useRoute()

const filter = ref(route.query.filter as string || 'all')
const keyword = ref('')

const title = computed(() => {
  if (filter.value === 'warning') return '红黄灯预警患者'
  if (filter.value === 'enrolled') return '入组患者列表'
  return '所有患者列表'
})

const { data: patients, loading } = useRequest(clinicalApi.getPatients)

const filteredPatients = computed(() => {
  if (!patients.value) return []
  let list = patients.value
  
  if (filter.value === 'warning') {
    list = list.filter((p: any) => p.statusTag === 'warning' || p.statusTag === 'danger')
  } else if (filter.value === 'enrolled') {
    list = list.filter((p: any) => p.statusTag !== 'muted' && p.enrollDate !== '-')
  }
  
  if (keyword.value) {
    list = list.filter((p: any) => p.name.includes(keyword.value) || p.phone.includes(keyword.value))
  }
  return list
})

const riskText = (level: string) => {
  if (level === 'red') return '高风险'
  if (level === 'yellow') return '中风险'
  return '低风险'
}

const goToDetail = (id: number) => {
  router.push(`/pages/patient-detail/index?id=${id}`)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-20px">
    <wd-navbar :title="title" fixed placeholder left-arrow @click-left="router.back()" v-if="!userStore.isHelper || filter !== 'all'" />
    <wd-navbar title="患者管理" fixed placeholder v-else />

    <view class="p-16px">
      <wd-search v-model="keyword" placeholder="请输入患者姓名或手机号搜索" hide-cancel light />

      <view v-if="loading" class="py-40px flex justify-center">
        <wd-loading />
      </view>
      
      <view v-else-if="filteredPatients.length === 0" class="py-40px text-center text-[#86909C] text-14px">
        暂无符合条件的患者
      </view>

      <view v-else class="mt-16px flex flex-col gap-12px">
        <view 
          v-for="p in filteredPatients" 
          :key="p.id"
          class="bg-white rounded-16px p-20px flex justify-between items-center shadow-sm border border-solid border-[#F0F2F5] active:scale-98 transition-transform"
          :class="{ 'border-l-4 border-l-solid border-l-[#D54941]': p.statusTag === 'danger' }"
          @click="goToDetail(p.id)"
        >
          <view class="flex-1">
            <view class="flex items-center gap-8px mb-8px">
              <text class="w-8px h-8px rounded-full" :class="p.riskLevel === 'red' ? 'bg-[#D54941] shadow-[0_0_8px_rgba(213,73,65,0.6)]' : (p.riskLevel === 'yellow' ? 'bg-[#E37318]' : 'bg-[#2BA471]')" />
              <text class="text-18px font-700 text-[#1D2129]">{{ p.name }}</text>
              <text class="text-13px text-[#86909C]">{{ p.gender }} | {{ p.age }} 岁</text>
              <text class="text-10px bg-[#E6F0FF] text-[#0052D9] px-6px py-2px rounded-4px">{{ p.medicationStatus }}</text>
            </view>
            <view class="text-13px text-[#86909C]">联系电话：{{ p.phone }}</view>
            <view class="text-13px text-[#86909C] mt-4px">入组日期：{{ p.enrollDate }}</view>
          </view>
          <view class="text-right flex flex-col items-end">
            <view class="px-8px py-4px rounded-6px text-12px mb-12px" :class="[
              p.statusTag === 'success' ? 'bg-[#E8F8E8] text-[#2BA471]' : '',
              p.statusTag === 'warning' ? 'bg-[#FFF2E6] text-[#E37318]' : '',
              p.statusTag === 'danger' ? 'bg-[#FFEBEB] text-[#D54941]' : '',
              p.statusTag === 'info' ? 'bg-[#E6F0FF] text-[#0052D9]' : '',
              p.statusTag === 'muted' ? 'bg-[#F2F3F5] text-[#86909C]' : ''
            ]">
              {{ p.status }}
            </view>
            <view class="text-[#0052D9] text-12px font-600">临床全景 ›</view>
            <view class="text-11px text-[#86909C] mt-4px">{{ riskText(p.riskLevel) }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

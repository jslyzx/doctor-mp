<script setup lang="ts">
import { doctorApi } from '@/api/doctor'

definePage({
  name: 'doctor-ae-list',
  layout: 'tabbar',
  style: { navigationBarTitleText: '异常事件' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('doctor-ae-list')
})

const router = useRouter()
const keyword = ref('')
const currentTab = ref('all')

const { data: todos, loading } = useRequest(doctorApi.getTodos)

const aeTodos = computed(() => {
  const listData = todos.value?.data || []
  let list = listData.filter((t: any) => currentTab.value === 'all' || t.type.includes('AE') || t.type.includes('异常'))
  if (currentTab.value === 'enroll') {
    list = listData.filter((t: any) => t.type === '入组确认')
  }
  if (currentTab.value === 'high') {
    list = list.filter((t: any) => t.priority === 'high')
  }
  if (keyword.value) {
    list = list.filter((t: any) => t.patient.includes(keyword.value))
  }
  return list
})

const goToHandler = (id: number) => {
  router.push(`/pages/doctor/ae-handler/index?id=${id}`)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px">
    <view class="bg-[#0052D9] pt-44px pb-38px px-20px text-white sticky top-0 z-20">
      <view class="flex justify-between items-center">
        <view class="text-24px font-800">待办事项</view>
        <view class="bg-white text-[#0052D9] px-12px py-4px rounded-20px text-12px font-700" @click="router.push('/pages/doctor/home/index')">返回工作台</view>
      </view>
    </view>

    <view class="mx-20px mt-[-24px] mb-16px relative z-30">
      <wd-search v-model="keyword" placeholder="搜索患者姓名查询事件" hide-cancel light />
    </view>

    <view class="px-16px">
      <view class="flex overflow-x-auto gap-10px pb-12px">
        <view
          v-for="tab in [
            { label: '全部', value: 'all' },
            { label: 'AE/异常', value: 'ae' },
            { label: '入组确认', value: 'enroll' },
            { label: '高优先级', value: 'high' },
          ]"
          :key="tab.value"
          class="whitespace-nowrap px-14px py-6px rounded-20px text-13px font-700"
          :class="currentTab === tab.value ? 'bg-[#E6F0FF] text-[#0052D9]' : 'bg-white text-[#86909C]'"
          @click="currentTab = tab.value"
        >
          {{ tab.label }}
        </view>
      </view>

      <view v-if="loading" class="py-40px flex justify-center"><wd-loading /></view>

      <view v-else-if="aeTodos.length === 0" class="py-40px text-center text-[#86909C] text-14px">
        当前暂无需要处理的异常事件 🎉
      </view>

      <view v-else class="mt-16px flex flex-col gap-16px">
        <view 
          v-for="ae in aeTodos" 
          :key="ae.id"
          class="bg-white rounded-20px p-20px flex flex-col border-l-4 border-solid shadow-sm active:scale-98 transition-transform"
          :class="ae.priority === 'high' ? 'border-[#D54941]' : 'border-[#E37318]'"
          @click="ae.type === '入组确认' ? router.push(`/pages/doctor/enroll-confirm/index?id=${ae.id}`) : goToHandler(ae.id)"
        >
          <view class="flex justify-between items-start mb-12px">
            <view>
              <view class="text-16px font-700 text-[#1D2129] mb-4px">{{ ae.patient }} <text class="text-13px text-[#86909C] font-400 ml-8px">{{ ae.gender || '男' }} | {{ ae.age || 48 }} 岁</text></view>
              <view class="text-13px font-600 inline-block px-8px py-2px rounded-6px mt-4px" :class="ae.type === '入组确认' ? 'bg-[#E6F0FF] text-[#0052D9]' : 'bg-[#FFEBEB] text-[#D54941]'">
                {{ ae.type === '入组确认' ? '待入组确认' : (ae.priority === 'high' ? '高优处理' : '普通处理') }}
              </view>
            </view>
            <view class="text-12px text-[#86909C]">{{ ae.time }}</view>
          </view>
          
          <view class="bg-[#F7F8FA] p-12px rounded-12px text-14px text-[#4E5969] leading-relaxed">
            <text class="font-600 text-[#1D2129]">事件描述：</text>{{ ae.desc }}
          </view>
          
          <view class="mt-16px flex justify-end">
            <view class="text-[#0052D9] text-14px font-600 bg-[#E8F3FF] px-16px py-6px rounded-16px">
              {{ ae.type === '入组确认' ? '确认入组' : '立即处理' }}
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

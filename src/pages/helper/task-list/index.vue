<script setup lang="ts">
import { helperApi } from '@/api/helper'

definePage({
  name: 'helper-task-list',
  layout: 'tabbar',
  style: { navigationBarTitleText: '任务管理' },
})

const { setTabbarItemActive } = useTabbar()
onShow(() => {
  setTabbarItemActive('helper-task-list')
})

const router = useRouter()
const currentTab = ref('all')
const keyword = ref('')

const tabs = [
  { label: '全部', value: 'all' },
  { label: '材料上传', value: '材料待上传' },
  { label: '现场入组', value: '现场入组' },
  { label: '患者教育', value: '教育' },
  { label: '异常回流', value: '异常回流' },
  { label: '失访召回', value: '失访召回' },
]

const { data: todosResponse, loading } = useRequest(helperApi.getTodos)

const filteredTodos = computed(() => {
  const listData = todosResponse.value?.data || []
  let list = currentTab.value === 'all' ? listData : listData.filter((t: any) => t.type.includes(currentTab.value))
  if (keyword.value) {
    list = list.filter((t: any) => t.patient.includes(keyword.value) || t.desc.includes(keyword.value))
  }
  return list
})

function getTaskIcon(type: string) {
  if (type.includes('教育')) return '📚'
  if (type.includes('补访')) return '📅'
  if (type.includes('召回')) return '📞'
  if (type.includes('异常')) return '⚠️'
  if (type.includes('材料')) return '📋'
  return '⏰'
}

function getTaskStatus(todo: any) {
  if (todo.time.includes('逾期')) return '已逾期'
  if (todo.priority === 'high') return '紧急'
  return '待处理'
}

function goTask(todo: any) {
  if (todo.type === '材料待上传') {
    router.push(`/pages/helper/upload-docs/index?id=${todo.id}`)
    return
  }
  router.push(`/pages/helper/task-detail/index?id=${todo.id}`)
}
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-100px flex flex-col">
    <wd-navbar title="任务管理中心" fixed placeholder />

    <view class="bg-white px-16px pt-12px pb-8px sticky top-[44px] z-10 shadow-sm border-b border-solid border-[#F0F2F5]">
      <wd-search v-model="keyword" placeholder="搜索患者姓名、任务描述" hide-cancel light />
      <view class="flex overflow-x-auto scrollbar-hide mt-10px">
        <view 
          v-for="tab in tabs" :key="tab.value"
          class="whitespace-nowrap px-16px py-6px rounded-full mr-12px transition-all text-14px font-600"
          :class="currentTab === tab.value ? 'bg-[#E8F8E8] text-[#2BA471]' : 'text-[#86909C]'"
          @click="currentTab = tab.value"
        >
          {{ tab.label }}
        </view>
      </view>
    </view>

    <view class="flex-1 p-16px">
      <view v-if="loading" class="py-40px flex justify-center"><wd-loading /></view>

      <view v-else-if="filteredTodos.length === 0" class="py-60px text-center text-[#86909C] text-14px flex flex-col items-center">
        <view class="text-48px mb-16px opacity-50">📋</view>
        该分类下暂无任务
      </view>

      <view v-else class="flex flex-col gap-16px">
        <view 
          v-for="todo in filteredTodos" 
          :key="todo.id"
          class="bg-white rounded-18px p-16px flex gap-12px border border-solid border-[#F0F2F5] shadow-sm active:scale-98 transition-transform"
          :class="{ '!bg-[#FFF2F2] !border-[#FFD8D8]': todo.type.includes('异常') }"
          @click="goTask(todo)"
        >
          <view class="w-44px h-44px rounded-full flex items-center justify-center text-20px font-700 flex-shrink-0" :class="[
                todo.type.includes('异常') ? 'bg-[#FFEBEB] text-[#D54941]' : 
                todo.type.includes('材料') ? 'bg-[#E6F0FF] text-[#0052D9]' :
                todo.type.includes('教育') ? 'bg-[#FFF2E6] text-[#E37318]' : 'bg-[#E8F8E8] text-[#2BA471]'
              ]">
            {{ getTaskIcon(todo.type) }}
          </view>
          <view class="flex-1 min-w-0">
            <view class="flex justify-between items-start mb-6px">
              <view class="text-16px font-800 text-[#1D2129]">{{ todo.patient }} <text class="text-12px text-[#86909C] font-400">患者</text></view>
              <view class="text-11px font-700" :class="todo.time.includes('逾期') || todo.priority === 'high' ? 'text-[#D54941]' : 'text-[#0052D9]'">{{ todo.time }}</view>
            </view>
            <view class="text-13px font-600 text-[#2BA471] mb-6px">{{ todo.type }}</view>
            <view class="text-13px text-[#4E5969] leading-relaxed mb-10px">{{ todo.desc }}</view>
            <view class="flex justify-between items-center">
              <view class="px-8px py-2px rounded-6px text-11px font-600 inline-block" :class="[
                  todo.priority === 'high' ? 'bg-[#FFEBEB] text-[#D54941]' : 
                  todo.priority === 'med' ? 'bg-[#FFF2E6] text-[#E37318]' : 'bg-[#E6F0FF] text-[#0052D9]'
                ]">
                {{ todo.priority === 'high' ? '高优先级' : (todo.priority === 'med' ? '中等' : '低优') }}
              </view>
              <view class="text-12px text-[#86909C]">{{ getTaskStatus(todo) }} · 更新于10分钟前</view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>

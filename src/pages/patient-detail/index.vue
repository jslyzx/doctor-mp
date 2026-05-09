<script setup lang="ts">
import { clinicalApi } from '@/api/clinical'

definePage({
  name: 'patient-detail',
  style: { navigationBarTitleText: '临床全景' },
})

const route = useRoute()
const router = useRouter()
const patientId = route.query.id as string

const currentTab = ref('timeline')
const showHistory = ref(false)

const { data: patient, loading: loadingPatient } = useRequest(() => clinicalApi.getPatientDetail(patientId))
const { data: timeline, loading: loadingTimeline } = useRequest(() => clinicalApi.getTimeline(patientId))

const previewImage = (url: string) => {
  uni.previewImage({ urls: [url] })
}

const riskMeta = computed(() => {
  const level = (patient.value as any)?.riskLevel
  if (level === 'red') return { text: '高风险', className: 'bg-[#D54941]' }
  if (level === 'yellow') return { text: '中风险', className: 'bg-[#E37318]' }
  return { text: '低风险', className: 'bg-[#2BA471]' }
})

const medicationSteps = [
  { cycle: 'C1D1', label: '首次给药', date: '2024-03-24', tag: '拓益 240mg', status: 'completed' },
  { cycle: 'C2D1', label: '第 2 周期', date: '2024-04-07', tag: '拓益 240mg', status: 'completed' },
  { cycle: 'C3D1', label: '第 3 周期', date: '2024-04-21', tag: 'irAE G2', status: 'warning' },
  { cycle: 'C4D1', label: '进行中', date: '2024-05-05', tag: '待执行', status: 'active' },
  { cycle: 'C5D1', label: '第 5 周期', date: '2024-05-19', tag: '', status: 'todo' },
]
</script>

<template>
  <view class="min-h-100vh bg-[#F7F8FA] pb-safe">
    <wd-navbar title="临床全景" fixed placeholder left-arrow @click-left="router.back()" />

    <view v-if="loadingPatient" class="py-40px flex justify-center">
      <wd-loading />
    </view>

    <view v-else-if="patient" class="p-16px">
      <!-- 患者摘要卡片 -->
      <view class="bg-gradient-to-br from-[#0052D9] to-[#002B80] rounded-20px p-20px text-white shadow-lg mb-20px relative overflow-hidden">
        <view class="absolute right-[-20px] top-[-20px] text-100px opacity-10">👤</view>
        <view class="flex justify-between items-start mb-16px relative z-1">
          <view>
            <view class="flex items-center gap-12px mb-4px">
              <text class="text-24px font-700">{{ patient.name }}</text>
              <text class="bg-white/20 px-8px py-2px rounded-12px text-12px backdrop-blur-sm">JS-{{ patient.id }}</text>
            </view>
            <view class="text-white/80 text-13px">{{ patient.gender }} | {{ patient.age }} 岁 | {{ patient.disease }}</view>
            <view class="flex items-center gap-8px mt-10px">
              <view class="bg-white/20 border border-solid border-white/30 px-8px py-2px rounded-6px text-12px">{{ patient.medicationStatus || '用药中' }}</view>
              <view class="flex items-center gap-6px bg-white/15 px-8px py-2px rounded-20px text-12px">
                <view class="w-8px h-8px rounded-full" :class="riskMeta.className"></view>
                {{ riskMeta.text }}
              </view>
            </view>
          </view>
          <view class="text-right">
            <view class="text-28px font-700 leading-none">32</view>
            <view class="text-11px text-white/70">入组天数</view>
          </view>
        </view>
        
        <view class="flex justify-between border-t border-solid border-white/20 pt-16px mt-16px relative z-1">
          <view>
            <view class="text-11px text-white/70 mb-4px">当前阶段</view>
            <view class="text-14px font-600">{{ patient.status }}</view>
          </view>
          <view>
            <view class="text-11px text-white/70 mb-4px">用药周期</view>
            <view class="text-14px font-600">{{ patient.cycle }}</view>
          </view>
          <view>
            <view class="text-11px text-white/70 mb-4px">主治医师</view>
            <view class="text-14px font-600">黄晓雅</view>
          </view>
        </view>
      </view>

      <!-- 用药历程 -->
      <view class="bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5] mb-20px">
        <view class="flex justify-between items-center mb-16px">
          <view class="text-16px font-700 text-[#1D2129]">用药历程</view>
          <view class="text-11px text-[#86909C]">Q2W 方案</view>
        </view>
        <scroll-view scroll-x class="whitespace-nowrap">
          <view class="inline-flex gap-12px pb-4px">
            <view v-for="step in medicationSteps" :key="step.cycle" class="w-104px flex flex-col items-center relative">
              <view
                class="w-42px h-42px rounded-full border-2 border-solid flex items-center justify-center text-11px font-800 mb-8px"
                :class="[
                  step.status === 'active' ? 'bg-[#0052D9] border-[#0052D9] text-white shadow-[0_4px_12px_rgba(0,82,217,0.24)]' : '',
                  step.status === 'completed' ? 'bg-white border-[#0052D9] text-[#0052D9]' : '',
                  step.status === 'warning' ? 'bg-white border-[#E37318] text-[#E37318]' : '',
                  step.status === 'todo' ? 'bg-white border-[#E5E6EB] text-[#86909C]' : '',
                ]"
              >
                {{ step.cycle }}
              </view>
              <view class="text-12px font-700 text-[#1D2129]">{{ step.label }}</view>
              <view class="text-10px text-[#86909C] mt-2px">{{ step.date }}</view>
              <view v-if="step.tag" class="text-9px mt-4px px-5px py-1px rounded-4px font-700" :class="step.status === 'warning' ? 'bg-[#FFF1F0] text-[#D54941]' : 'bg-[#E6F0FF] text-[#0052D9]'">{{ step.tag }}</view>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 选项卡 -->
      <view class="flex bg-[#E5E6EB] p-4px rounded-12px mb-20px">
        <view class="flex-1 text-center py-8px rounded-8px text-14px font-600 transition-all" :class="currentTab === 'timeline' ? 'bg-white shadow-sm text-[#0052D9]' : 'text-[#86909C]'" @click="currentTab = 'timeline'">
          全景时间轴
        </view>
        <view class="flex-1 text-center py-8px rounded-8px text-14px font-600 transition-all" :class="currentTab === 'docs' ? 'bg-white shadow-sm text-[#0052D9]' : 'text-[#86909C]'" @click="currentTab = 'docs'">
          建档档案
        </view>
      </view>

      <!-- 时间轴内容 -->
      <view v-if="currentTab === 'timeline'">
        <view v-if="loadingTimeline" class="py-20px flex justify-center"><wd-loading /></view>
        <view v-else-if="timeline" class="bg-white rounded-20px p-20px shadow-sm border border-solid border-[#F0F2F5]">
          <view v-for="(item, index) in timeline" :key="item.id" class="flex gap-16px mb-24px last:mb-0">
            <!-- 左侧时间与轴线 -->
            <view class="w-60px flex flex-col items-center flex-shrink-0 relative">
              <view class="text-12px font-600 text-[#1D2129]">{{ item.date.substring(5) }}</view>
              <view class="text-10px text-[#86909C]">{{ item.date.substring(0, 4) }}</view>
              <view class="w-12px h-12px rounded-full mt-8px z-1 relative border-2 border-solid border-white" :class="[
                item.type === 'danger' ? 'bg-[#D54941] shadow-[0_0_8px_rgba(213,73,65,0.4)]' : 
                item.type === 'success' ? 'bg-[#2BA471]' : 
                item.type === 'check' ? 'bg-[#FF9F43]' : 'bg-[#0052D9]'
              ]"></view>
              <view v-if="index !== timeline.length - 1" class="absolute top-40px bottom-[-24px] w-2px bg-[#F0F2F5]"></view>
            </view>
            <!-- 右侧内容 -->
            <view class="flex-1 bg-[#F7F8FA] rounded-12px p-16px" :class="{ 'border border-solid border-[#D54941]/30 bg-[#FFEBEB]/50': item.type === 'danger' }">
              <view class="text-15px font-700 mb-8px" :class="item.type === 'danger' ? 'text-[#D54941]' : 'text-[#1D2129]'">{{ item.title }}</view>
              <view class="text-13px text-[#4E5969] leading-normal">{{ item.content }}</view>
            </view>
          </view>
        </view>
      </view>

      <!-- 档案内容 -->
      <view v-else class="grid grid-cols-2 gap-12px">
        <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]" @click="previewImage('https://picsum.photos/id/10/400/600')">
          <view class="w-40px h-40px bg-[#E8F3FF] text-[#0052D9] rounded-12px flex items-center justify-center text-20px mb-12px">🪪</view>
          <view class="text-14px font-700 text-[#1D2129]">身份证扫描件</view>
          <view class="text-11px text-[#86909C] mt-4px">2024-03-01</view>
        </view>
        <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]" @click="previewImage('https://picsum.photos/id/20/400/600')">
          <view class="w-40px h-40px bg-[#FFEBEB] text-[#D54941] rounded-12px flex items-center justify-center text-20px mb-12px">🏥</view>
          <view class="text-14px font-700 text-[#1D2129]">病理学诊断</view>
          <view class="text-11px text-[#86909C] mt-4px">2024-03-02</view>
        </view>
        <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]" @click="previewImage('https://picsum.photos/id/30/400/600')">
          <view class="w-40px h-40px bg-[#E8F8E8] text-[#2BA471] rounded-12px flex items-center justify-center text-20px mb-12px">📝</view>
          <view class="text-14px font-700 text-[#1D2129]">知情同意书</view>
          <view class="text-11px text-[#86909C] mt-4px">2024-03-05</view>
        </view>
        <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]" @click="previewImage('https://picsum.photos/id/40/400/600')">
          <view class="w-40px h-40px bg-[#FFF2E6] text-[#E37318] rounded-12px flex items-center justify-center text-20px mb-12px">💊</view>
          <view class="text-14px font-700 text-[#1D2129]">首剂处方单</view>
          <view class="text-11px text-[#86909C] mt-4px">2024-03-15</view>
        </view>
        <view class="bg-white rounded-16px p-16px shadow-sm border border-solid border-[#F0F2F5]" @click="showHistory = true">
          <view class="w-40px h-40px bg-[#E6F0FF] text-[#0052D9] rounded-12px flex items-center justify-center text-20px mb-12px">📈</view>
          <view class="text-14px font-700 text-[#1D2129]">治疗历程</view>
          <view class="text-11px text-[#86909C] mt-4px">已同步</view>
        </view>
      </view>

    </view>
  </view>

  <wd-popup v-model="showHistory" position="bottom" custom-style="height: 86vh; border-radius: 24px 24px 0 0; overflow: hidden;">
    <view class="h-full bg-[#F7F8FA] flex flex-col">
      <view class="bg-white px-20px py-16px flex justify-between items-center border-b border-solid border-[#E5E6EB]">
        <view class="text-18px font-700 text-[#1D2129]">治疗历程详情</view>
        <view class="w-32px h-32px rounded-full bg-[#F2F3F5] flex items-center justify-center text-[#4E5969]" @click="showHistory = false">×</view>
      </view>
      <scroll-view scroll-y class="flex-1 p-20px box-border">
        <view class="relative pl-24px">
          <view class="absolute left-7px top-0 bottom-0 w-2px bg-[#DDE2EE]"></view>
          <view v-for="item in [
            { type: '确诊与分期', title: '非小细胞肺癌 (NSCLC) IIIb期', meta: '2024-02-15 | 瑞金医院', detail: 'CT 示左肺上叶占位，病理示腺癌。PD-L1 表达 TPS=45%。', color: '#0052D9' },
            { type: '治疗方案确定', title: '特瑞普利单抗联合化疗', meta: '2024-03-24 | 黄晓雅医师', detail: '一线治疗方案，特瑞普利单抗 240mg Q3W。', color: '#0052D9' },
            { type: '疗效评价', title: '部分缓解 (PR)', meta: '2024-04-28 | RECIST 1.1', detail: '靶病灶长径总和较基线缩小 32%，无新发病灶。', color: '#2BA471' },
            { type: '不良反应记录', title: '免疫相关性皮疹', meta: '2024-05-02 | Grade 2', detail: '局部瘙痒，建议对症用药并持续观察。', color: '#E37318' },
          ]" :key="item.title" class="relative mb-20px">
            <view class="absolute left-[-22px] top-4px w-12px h-12px rounded-full border-2 border-solid border-white" :style="{ background: item.color }"></view>
            <view class="bg-white rounded-12px p-16px border border-solid border-[#EBEDF2]">
              <view class="text-11px font-700 mb-4px" :style="{ color: item.color }">{{ item.type }}</view>
              <view class="text-15px font-700 text-[#1D2129] mb-8px">{{ item.title }}</view>
              <view class="text-12px text-[#86909C] mb-10px">{{ item.meta }}</view>
              <view class="text-13px text-[#4E5969] leading-relaxed bg-[#F7F8FA] rounded-8px p-10px">{{ item.detail }}</view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  </wd-popup>
</template>

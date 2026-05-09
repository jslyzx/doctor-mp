import { useUserStore } from '@/store/userStore'

export interface TabbarItem {
  name: string
  value?: number
  active: boolean
  title: string
  icon: string
  path: string
}

const doctorTabs = ref<TabbarItem[]>([
  { name: 'doctor-home', active: true, title: '工作台', icon: 'home', path: '/pages/doctor/home/index' },
  { name: 'doctor-management', active: false, title: '患者管理', icon: 'user', path: '/pages/doctor/management/index' },
  { name: 'doctor-ae-list', active: false, title: '异常事件', icon: 'exclamation-circle', path: '/pages/doctor/ae-list/index' },
  { name: 'doctor-my', active: false, title: '我的', icon: 'user', path: '/pages/doctor/my/index' },
])

const helperTabs = ref<TabbarItem[]>([
  { name: 'helper-home', active: true, title: '工作台', icon: 'home', path: '/pages/helper/home/index' },
  { name: 'helper-task-list', active: false, title: '任务管理', icon: 'file-text', path: '/pages/helper/task-list/index' },
  { name: 'patient-list', active: false, title: '患者管理', icon: 'user', path: '/pages/patient-list/index' },
  { name: 'helper-report-center', active: false, title: '数据报表', icon: 'chart-bar', path: '/pages/helper/report-center/index' },
  { name: 'helper-my', active: false, title: '我的', icon: 'user', path: '/pages/helper/my/index' },
])

export function useTabbar() {
  const userStore = useUserStore()

  const tabbarList = computed(() => {
    return userStore.isDoctor ? doctorTabs.value : helperTabs.value
  })

  const activeTabbar = computed(() => {
    const item = tabbarList.value.find(item => item.active)
    return item || tabbarList.value[0]
  })

  const getTabbarItemValue = (name: string) => {
    const item = tabbarList.value.find(item => item.name === name)
    return item?.value
  }

  const setTabbarItem = (name: string, value: number) => {
    const tabs = userStore.isDoctor ? doctorTabs.value : helperTabs.value
    const tabbarItem = tabs.find(item => item.name === name)
    if (tabbarItem) {
      tabbarItem.value = value
    }
  }

  const setTabbarItemActive = (name: string) => {
    const tabs = userStore.isDoctor ? doctorTabs.value : helperTabs.value
    tabs.forEach((item) => {
      item.active = item.name === name
    })
  }

  return {
    tabbarList,
    activeTabbar,
    getTabbarItemValue,
    setTabbarItem,
    setTabbarItemActive,
  }
}

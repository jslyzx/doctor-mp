import { defineStore } from 'pinia'

type UserRole = 'doctor' | 'helper'

export interface UserInfo {
  id: string
  name: string
  role: UserRole
  title: string
  dept: string
  hospital: string
  avatar: string
  phone: string
  isLoggedIn: boolean
  center?: string
}

export const useUserStore = defineStore('user', () => {
  const info = ref<UserInfo>({
    id: '',
    name: '',
    role: 'doctor',
    title: '',
    dept: '',
    hospital: '',
    avatar: '',
    phone: '',
    isLoggedIn: false,
  })

  const isDoctor = computed(() => info.value.role === 'doctor')
  const isHelper = computed(() => info.value.role === 'helper')

  function update(data: Partial<UserInfo>) {
    Object.assign(info.value, data)
  }

  function login(role: UserRole) {
    if (role === 'doctor') {
      update({
        id: 'DR' + Math.floor(Math.random() * 1000),
        name: '黄晓雅',
        role: 'doctor',
        title: '主治医师',
        dept: '肿瘤科',
        hospital: '南京鼓楼医院',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        phone: '13800138000',
        isLoggedIn: true,
      })
    }
    else {
      update({
        id: 'HP' + Math.floor(Math.random() * 1000),
        name: '陈美琳',
        role: 'helper',
        title: '项目专员',
        dept: '肿瘤科',
        hospital: '南京鼓楼医院',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mimi',
        phone: '13900139000',
        center: '华东中心',
        isLoggedIn: true,
      })
    }
  }

  function logout() {
    update({ isLoggedIn: false })
  }

  return {
    info,
    isDoctor,
    isHelper,
    update,
    login,
    logout,
  }
})

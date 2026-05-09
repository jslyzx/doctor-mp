<script lang="ts" setup>
const router = useRouter()
const route = useRoute()
const { activeTabbar, getTabbarItemValue, setTabbarItemActive, tabbarList } = useTabbar()

function handleTabbarChange({ value }: { value: string }) {
  const target = tabbarList.value.find(item => item.name === value)
  if (target) {
    setTabbarItemActive(value)
    uni.switchTab({
      url: target.path,
    })
  }
}

onMounted(() => {
  // #ifdef MP-WEIXIN
  uni.hideTabBar()
  // #endif
  nextTick(() => {
    const currentPath = `/${route.path}`
    const target = tabbarList.value.find(item => item.path === currentPath)
    if (target) {
      setTabbarItemActive(target.name)
    }
  })
})
</script>

<script lang="ts">
export default {
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: 'shared',
  },
}
</script>

<template>
  <slot />
  <wd-gap safe-area-bottom height="var(--wot-tabbar-height, 50px)" />

  <wd-tabbar
    :model-value="activeTabbar.name" bordered safe-area-inset-bottom fixed
    @change="handleTabbarChange"
  >
    <wd-tabbar-item
      v-for="(item, index) in tabbarList" :key="index" :name="item.name"
      :value="getTabbarItemValue(item.name)" :title="item.title" :icon="item.icon"
    />
  </wd-tabbar>
  <global-toast />
  <global-loading />
  <global-dialog />
</template>

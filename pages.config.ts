import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
  globalStyle: {
    navigationBarBackgroundColor: '@navBgColor',
    navigationBarTextStyle: '@navTxtStyle',
    navigationBarTitleText: '君实临床管理',
    backgroundColor: '@bgColor',
    backgroundTextStyle: '@bgTxtStyle',
    backgroundColorTop: '@bgColorTop',
    backgroundColorBottom: '@bgColorBottom',
    enablePullDownRefresh: false,
    onReachBottomDistance: 50,
    animationType: 'pop-in',
    animationDuration: 300,
  },
  tabBar: {
    custom: true,
    customize: true,
    overlay: true,
    height: '0',
    color: '@tabColor',
    selectedColor: '@tabSelectedColor',
    backgroundColor: '@tabBgColor',
    borderStyle: '@tabBorderStyle',
    list: [
      { pagePath: 'pages/login/index' },
      { pagePath: 'pages/doctor/home/index' },
      { pagePath: 'pages/doctor/management/index' },
      { pagePath: 'pages/doctor/ae-list/index' },
      { pagePath: 'pages/doctor/my/index' },
      { pagePath: 'pages/helper/home/index' },
      { pagePath: 'pages/helper/task-list/index' },
      { pagePath: 'pages/patient-list/index' },
      { pagePath: 'pages/helper/report-center/index' },
      { pagePath: 'pages/helper/my/index' }
    ],
  },
})

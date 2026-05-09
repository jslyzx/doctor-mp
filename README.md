# doctor-mp

君实 PSP 医生端与项目专员端共用小程序原型，基于 `doctor` 与 `helper` 原型还原核心工作流。

## 页面范围

- 医生端：工作台、患者管理、异常事件、入组确认、AE/SAE 处理、数据统计、个人中心。
- 项目专员端：工作台、任务管理、任务处理、材料上传、现场入组、首周期教育、失访召回、异常回流、工作纪实、培训中心、数据报表、个人中心。
- 公共页面：登录、患者列表、临床全景、消息中心。

## 常用命令

```bash
pnpm install
pnpm run build:mp-weixin
pnpm run type-check
```

微信开发者工具导入 `dist/build/mp-weixin` 预览。

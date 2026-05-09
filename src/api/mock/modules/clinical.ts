import { defineMock } from '@alova/mock'
import { generateMockData } from '../utils/generators'

const patients = [
  { id: 101, name: '沈传浩', age: 52, gender: '男', status: '已入组', statusTag: 'success', riskLevel: 'green', medicationStatus: '拓益 240mg', phone: '15201234701', enrollDate: '2024-03-15', disease: 'NSCLC', cycle: 'C3D1', lastFollowUp: '3天前' },
  { id: 102, name: '张英杰', age: 45, gender: '男', status: '筛选中', statusTag: 'warning', riskLevel: 'yellow', medicationStatus: '待入组', phone: '13811223344', enrollDate: '-', disease: '实体瘤', cycle: '-', lastFollowUp: '3天前' },
  { id: 103, name: '王丽华', age: 61, gender: '女', status: '随访中', statusTag: 'info', riskLevel: 'green', medicationStatus: '随访期', phone: '13599887766', enrollDate: '2024-02-10', disease: '尿路上皮癌', cycle: 'Done', lastFollowUp: '3天前' },
  { id: 104, name: '刘保平', age: 48, gender: '男', status: '发生 AE', statusTag: 'danger', riskLevel: 'red', medicationStatus: 'irAE G2', phone: '17300000000', enrollDate: '2024-04-01', disease: 'NSCLC', cycle: 'C1D1', lastFollowUp: '3天前' },
  { id: 105, name: '刘建国', age: 55, gender: '男', status: '现场补访', statusTag: 'info', riskLevel: 'yellow', medicationStatus: 'C8D14', phone: '13912342233', enrollDate: '2023-11-20', disease: '晚期胃癌', cycle: 'C8D14', lastFollowUp: '1天前' },
]

const timeline = [
  { id: 1, date: '2024-03-01', title: '初诊入库', content: '门诊部初步诊断并转入项目组筛选。', type: 'milestone' },
  { id: 2, date: '2024-03-05', title: '签署知情同意书', content: '由专员陈美琳协助完成纸质签署并扫码入组。', type: 'check', photos: ['https://picsum.photos/id/20/400/600', 'https://picsum.photos/id/24/400/600'] },
  { id: 3, date: '2024-03-15', title: '正式入组', content: '符合入排标准，触发首次给药教育。', type: 'success' },
  { id: 4, date: '2024-04-10', title: '给药周期 1', content: '完成首轮 ADC 药物输注，进行出院前教育。', type: 'info' },
  { id: 5, date: '2024-04-18', title: '发生 AE (皮疹)', content: '患者自述局部瘙痒，专员已提交异常回流处理。', type: 'danger', photos: ['https://picsum.photos/id/64/400/400'] },
]

const messages = [
  { id: 100, type: "bind", unread: true, title: "新患者绑定通知", desc: "患者【林*国】已扫码绑定，请关注其资料提交进度，如有需要可协助上传。", time: "5 分钟前", icon: "👤", color: "bg-green" },
  { id: 101, type: "announcement", unread: true, title: "项目补丁说明 V2.4", desc: "请各位专员务必于本周五前完成 D10 随访数据的二次质控核对。", time: "10 分钟前", icon: "📢", color: "bg-blue" },
  { id: 102, type: "alert", unread: true, title: "随访即将逾期预警", desc: "患者【曹*云】的 D1 访视教育任务还有 2 小时截止，请尽快处理。", time: "1 小时前", icon: "⏰", color: "bg-rose" }
]

export default defineMock({
  '[GET]/api/patients': () => {
    return generateMockData.baseResponse(patients)
  },
  '[GET]/api/patients/{id}': ({ params }) => {
    return generateMockData.baseResponse(patients.find(p => p.id === Number(params.id)) || patients[0])
  },
  '[GET]/api/patients/{id}/timeline': () => {
    return generateMockData.baseResponse(timeline)
  },
  '[GET]/api/messages': () => {
    return generateMockData.baseResponse(messages)
  }
})

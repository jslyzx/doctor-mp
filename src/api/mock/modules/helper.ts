import { defineMock } from '@alova/mock'
import { generateMockData } from '../utils/generators'

const helperTodos = [
  { id: 0, type: "材料待上传", patient: "林*国", priority: "med", desc: "患者已绑定，尚未上传入组资料", time: "刚刚" },
  { id: 1, type: "现场入组", patient: "张*华", priority: "high", desc: "需核对知情同意书签字", time: "10:30" },
  { id: 2, type: "周期提醒", patient: "李*明", priority: "med", desc: "D21 访视提醒（短信已发）", time: "14:00" },
  { id: 3, type: "异常回流", patient: "陈*生", priority: "high", desc: "AE 回流：皮疹数据漏填", time: "15:30" },
  { id: 4, type: "失访召回", patient: "张*兰", priority: "low", desc: "失访召回：第二次电话联系", time: "明天" },
  { id: 5, type: "首周期教育", patient: "曹*云", priority: "high", desc: "ADC 药物输注后教育", time: "剩余 2小时" },
  { id: 6, type: "现场补访", patient: "刘*财", priority: "med", desc: "D14 实验室检查检查单核对", time: "已逾期 1天" }
]

export default defineMock({
  '[GET]/api/helper/todos': () => {
    return generateMockData.baseResponse(helperTodos)
  },
  '[GET]/api/helper/stats': () => {
    return generateMockData.baseResponse({
      totalPatients: 84,
      monthlyEnrolled: 12,
      pendingFollowup: 5
    })
  },
  '[GET]/api/helper/project-data': () => {
    return generateMockData.baseResponse({
      info: {
        fullName: "基于抗体药物偶联物(ADC)在晚期实体瘤患者中的临床辅助研究",
        code: "JS-ADC-001-V2",
        sponsor: "君实生物科技责任有限公司",
        stage: "临床 III 期"
      }
    })
  }
})

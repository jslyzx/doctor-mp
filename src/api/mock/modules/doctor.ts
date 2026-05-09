import { defineMock } from '@alova/mock'
import { generateMockData } from '../utils/generators'

const doctorTodos = [
  { id: 1, type: "入组确认", patient: "吴建国", priority: "high", desc: "专员已提交入组申请，请确认", time: "刚刚" },
  { id: 2, type: "AE 上报", patient: "张建军", priority: "high", desc: "发生 2 级皮疹，伴瘙痒", time: "10:24" },
  { id: 3, type: "服药异常", patient: "赵刚", priority: "med", desc: "患者反馈漏服一次试验药物", time: "昨天" }
]

const enrollTasks = [
  { 
    id: 1, 
    patient: "张英杰", 
    gender: "男", 
    age: 45, 
    diagnosis: "非小细胞肺癌", 
    stage: "IV 期", 
    helper: "陈美琳", 
    submitTime: "2024-04-20 10:30",
    address: "上海市浦东新区张江路 888 弄",
    phone: "138****8888",
    idCardPhoto: "https://images.unsplash.com/photo-1554224155-1696413575b3?w=400",
    diagnosisPhoto: "https://images.unsplash.com/photo-1576091160550-2173dad99978?w=400",
    consentPhotos: [
      "https://images.unsplash.com/photo-1584433144859-1fc3ab84a9ec?w=400",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400"
    ]
  },
  { 
    id: 3, 
    patient: "李明建", 
    gender: "男", 
    age: 62, 
    diagnosis: "胃癌", 
    stage: "III 期", 
    helper: "王伟", 
    submitTime: "2024-04-19 15:40",
    address: "苏州市工业园区星湖街 1 号",
    phone: "139****1234",
    idCardPhoto: "https://images.unsplash.com/photo-1554224155-1696413575b3?w=400",
    diagnosisPhoto: "https://images.unsplash.com/photo-1576091160550-2173dad99978?w=400",
    consentPhotos: [
      "https://images.unsplash.com/photo-1584433144859-1fc3ab84a9ec?w=400"
    ]
  }
]

export default defineMock({
  '[GET]/api/doctor/todos': () => {
    return generateMockData.baseResponse(doctorTodos)
  },
  '[GET]/api/doctor/enroll-tasks/{id}': ({ params }) => {
    return generateMockData.baseResponse(enrollTasks.find(t => t.id === Number(params.id)) || enrollTasks[0])
  },
  '[POST]/api/doctor/enroll-tasks/{id}/confirm': () => {
    return generateMockData.baseResponse({ success: true })
  },
  '[POST]/api/doctor/enroll-tasks/{id}/reject': () => {
    return generateMockData.baseResponse({ success: true })
  },
  '[POST]/api/doctor/ae/handle': () => {
    return generateMockData.baseResponse({ success: true })
  },
  '[GET]/api/doctor/stats': () => {
    return generateMockData.baseResponse({
      warningCount: 2,
      totalEnrolled: 8,
      aeCount: 2,
      targetEnrolled: 100,
      currentEnrolled: 68,
      completionRate: 68,
      dropoutRate: 3.2,
      statusDistribution: {
        enrolled: 68,
        exit: 5,
        meds: 51,
        reduce: 8,
        adjust: 12,
        stop: 4,
        red: 2,
        yellow: 6,
      },
    })
  }
})

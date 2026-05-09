import { alovaInstance } from './index'

export const doctorApi = {
  getTodos: () => alovaInstance.Get('/api/doctor/todos'),
  getEnrollTask: (id: string) => alovaInstance.Get(`/api/doctor/enroll-tasks/${id}`),
  confirmEnroll: (id: string) => alovaInstance.Post(`/api/doctor/enroll-tasks/${id}/confirm`),
  rejectEnroll: (id: string, reason: string) => alovaInstance.Post(`/api/doctor/enroll-tasks/${id}/reject`, { reason }),
  handleAE: (data: any) => alovaInstance.Post('/api/doctor/ae/handle', data),
  getStats: () => alovaInstance.Get('/api/doctor/stats'),
}

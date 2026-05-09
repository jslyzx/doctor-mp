import { alovaInstance } from './index'

export const clinicalApi = {
  getPatients: (params?: any) => alovaInstance.Get('/api/patients', { params }),
  getPatientDetail: (id: string) => alovaInstance.Get(`/api/patients/${id}`),
  getTimeline: (id: string) => alovaInstance.Get(`/api/patients/${id}/timeline`),
  getMessages: () => alovaInstance.Get('/api/messages'),
}

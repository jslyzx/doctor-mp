import { alovaInstance } from './index'

export const helperApi = {
  getTodos: () => alovaInstance.Get('/api/helper/todos'),
  getStats: () => alovaInstance.Get('/api/helper/stats'),
  getProjectData: () => alovaInstance.Get('/api/helper/project-data'),
}

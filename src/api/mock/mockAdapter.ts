import { uniappMockResponse, uniappRequestAdapter } from '@alova/adapter-uniapp'
import { createAlovaMockAdapter } from '@alova/mock'

import commonMocks from './modules/common'
import patientMocks from './modules/patient'
import clinicalMocks from './modules/clinical'
import helperMocks from './modules/helper'
import doctorMocks from './modules/doctor'

const allMocks = [
  doctorMocks,
  commonMocks,
  patientMocks,
  clinicalMocks,
  helperMocks,
]

const mockAdapter = createAlovaMockAdapter(allMocks, {
  httpAdapter: uniappRequestAdapter,
  onMockResponse: uniappMockResponse,
  enable: true,
  delay: Math.random() * 400 + 200,
  mockRequestLogger: import.meta.env.MODE === 'development',
  matchMode: 'pathname',
})

export default mockAdapter

export const generateMockData = {
  baseResponse<T>(data: T) {
    return {
      code: 0,
      message: 'success',
      data,
    }
  },
}
